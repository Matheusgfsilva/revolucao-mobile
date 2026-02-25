import { useState, useEffect, useRef, useCallback } from 'react';
import { Card } from '../../components/Card';
import { GameState } from '../../state/gameState';

interface EraProps { state: GameState; onComplete: (decisoes?: Record<string, any>, upgrades?: any) => void; onExit: () => void; }

interface Arrow {
    id: number;
    dir: 'left' | 'down' | 'up' | 'right';
    y: number; // 0 to 100 (%)
    hit: boolean;
    missed: boolean;
}

const DIRS = ['left', 'down', 'up', 'right'] as const;
const COLORS = { left: '#a855f6', down: '#3b82f6', up: '#22c55e', right: '#ef4444' };
const KEYS = { ArrowLeft: 'left', ArrowDown: 'down', ArrowUp: 'up', ArrowRight: 'right' };

// Configurações do Jogo
const SPEED = 1.0; // Rapidez da queda
const SPAWN_RATE = 40; // Frames entre cada seta
const HIT_ZONE_Y = 85;
const HIT_TOLERANCE = 10; // % de tolerância para acertar
const GAME_DURATION = 15; // Segundos

export function Era7TikTok({ onComplete, onExit }: EraProps) {
    const [started, setStarted] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [gameOver, setGameOver] = useState(false);
    const [score, setScore] = useState(0);
    const [combo, setCombo] = useState(0);
    const [maxCombo, setMaxCombo] = useState(0);
    const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
    const [feedback, setFeedback] = useState<{ msg: string, color: string } | null>(null);

    // Refs para o loop de animação
    const requestRef = useRef<number>();
    const stateRef = useRef({
        arrows: [] as Arrow[],
        frames: 0,
        score: 0,
        combo: 0,
        maxCombo: 0,
        isPlaying: false,
        nextId: 0,
        timeElapsed: 0,
        lastTime: 0
    });

    const [renderArrows, setRenderArrows] = useState<Arrow[]>([]);

    const updateFeedback = (msg: string, color: string) => {
        setFeedback({ msg, color });
        setTimeout(() => setFeedback(null), 500);
    };

    const startGame = () => {
        setIsPlaying(true);
        setGameOver(false);
        setScore(0);
        setCombo(0);
        setMaxCombo(0);
        setTimeLeft(GAME_DURATION);

        stateRef.current = {
            arrows: [],
            frames: 0,
            score: 0,
            combo: 0,
            maxCombo: 0,
            isPlaying: true,
            nextId: 0,
            timeElapsed: 0,
            lastTime: performance.now()
        };

        if (requestRef.current) cancelAnimationFrame(requestRef.current);
        requestRef.current = requestAnimationFrame(gameLoop);
    };

    const gameOverHandler = () => {
        stateRef.current.isPlaying = false;
        setIsPlaying(false);
        setGameOver(true);
        if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };

    // Game Timer
    useEffect(() => {
        let timer: ReturnType<typeof setInterval>;
        if (isPlaying && timeLeft > 0) {
            timer = setInterval(() => {
                setTimeLeft(prev => prev - 1);
            }, 1000);
        } else if (isPlaying && timeLeft === 0) {
            gameOverHandler();
        }
        return () => clearInterval(timer);
    }, [isPlaying, timeLeft]);

    const gameLoop = useCallback((currentTime: number) => {
        const s = stateRef.current;
        if (!s.isPlaying) return;

        let deltaTime = (currentTime - s.lastTime) / 1000;
        if (deltaTime > 0.1) deltaTime = 0.1;
        s.lastTime = currentTime;

        const fpsScale = deltaTime * 60;
        s.timeElapsed += deltaTime;


        // Spawn de Setas
        if (s.timeElapsed >= (SPAWN_RATE / 60)) {
            s.timeElapsed -= (SPAWN_RATE / 60);

            const dir = DIRS[Math.floor(Math.random() * DIRS.length)];
            s.arrows.push({
                id: s.nextId++,
                dir,
                y: -10, // Começa fora da tela em cima
                hit: false,
                missed: false
            });
        }

        // Mover Setas
        for (let i = 0; i < s.arrows.length; i++) {
            const arrow = s.arrows[i];
            if (!arrow.hit) {
                arrow.y += SPEED * fpsScale;

                // Miss (passou da zona de hit)
                if (arrow.y > HIT_ZONE_Y + HIT_TOLERANCE && !arrow.missed) {
                    arrow.missed = true;
                    s.combo = 0;
                    setCombo(0);
                }
            }
        }

        // Limpar setas velhas ou acertadas (que já passaram muito da tela)
        s.arrows = s.arrows.filter(a => a.y < 120 && !a.hit);

        setRenderArrows([...s.arrows]);
        requestRef.current = requestAnimationFrame(gameLoop);
    }, []);

    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        if (!stateRef.current.isPlaying) return;

        const dirPressed = Object.entries(KEYS).find(([key]) => key === e.code)?.[1];
        if (!dirPressed) return;

        e.preventDefault();

        const s = stateRef.current;

        // Achar a seta mais próxima da zona de acerto (HIT_ZONE_Y) que seja da mesma direção
        const targetArrow = s.arrows
            .filter(a => a.dir === dirPressed && !a.hit && !a.missed)
            .sort((a, b) => Math.abs(a.y - HIT_ZONE_Y) - Math.abs(b.y - HIT_ZONE_Y))[0];

        if (targetArrow) {
            const distance = Math.abs(targetArrow.y - HIT_ZONE_Y);

            if (distance <= HIT_TOLERANCE) {
                // HIT!
                targetArrow.hit = true;

                let points = 10;
                let msg = "BOM!";
                let color = "#3b82f6";

                if (distance <= HIT_TOLERANCE / 3) {
                    points = 50; // Perfeito!
                    msg = "PERFEITO!";
                    color = "#fbbf24";
                }

                s.combo += 1;
                if (s.combo > s.maxCombo) s.maxCombo = s.combo;
                s.score += points * Math.max(1, Math.floor(s.combo / 5));

                setScore(s.score);
                setCombo(s.combo);
                setMaxCombo(s.maxCombo);
                updateFeedback(msg, color);
            } else if (targetArrow.y > HIT_ZONE_Y - HIT_TOLERANCE - 20) {
                // Apertou muito cedo ou muito tarde, mas estava perto (conta como erro)
                s.combo = 0;
                setCombo(0);
                updateFeedback("ERROU", "#ef4444");
            }
        } else {
            // Apertou sem ter seta (Penalidade opcional)
            s.combo = 0;
            setCombo(0);
        }
    }, []);

    useEffect(() => {
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [handleKeyDown]);

    // Limpeza na desmontagem
    useEffect(() => {
        return () => {
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
        };
    }, []);

    const renderArrowIcon = (dir: string) => {
        switch (dir) {
            case 'left': return '⬅️';
            case 'down': return '⬇️';
            case 'up': return '⬆️';
            case 'right': return '➡️';
            default: return '⬆️';
        }
    };

    const concluir = () => {
        // Boost baseado na pontuação
        const boost = score > 1000 ? 0.5 : (score > 500 ? 0.2 : 0);
        onComplete({ dancaScore: score, maxCombo: stateRef.current.maxCombo }, { algoritmoBoost: boost });
    };

    if (!started) {
        return (
            <div className="screen center-content">
                <button
                    style={{ position: "absolute", top: "1rem", left: "1rem", zIndex: 10, padding: "0.5rem 1rem", fontSize: "0.85rem", opacity: 0.8 }}
                    className="btn-outline"
                    onClick={onExit}
                >
                    Sair
                </button>
                <div className="card p-6 md:p-8 max-w-[600px] w-full mx-auto my-8 text-left" style={{ touchAction: 'none' }}>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-emerald-400 mb-2">
                        Era 7: Algoritmo de Dancinha (TikTok)
                    </h1>

                    <h2 className="text-xl md:text-2xl font-semibold text-slate-300 mb-6">
                        2016–2024
                    </h2>

                    <p className="text-slate-300 text-lg mb-6 leading-relaxed">
                        A revolução dos vídeos curtos em formato vertical dominou o mundo. O foco mudou das conexões com amigos para o entretenimento algorítmico puro, onde qualquer pessoa pode viralizar em questão de segundos.
                    </p>

                    <ul className="list-disc pl-5 text-left space-y-3 mb-8 text-slate-300 text-lg">
                        <li><span className="font-semibold text-white">Vídeos curtos</span>, verticais e em loop infinito.</li>
                        <li><span className="font-semibold text-white">O poderoso algoritmo "For You"</span> que entende seus gostos rapidamente.</li>
                        <li><span className="font-semibold text-white">Febre dos desafios de dança</span> (trends) e dublagens (lip-sync).</li>
                        <li><span className="font-semibold text-white">A tela do celular inteira</span> funcionando como a interface principal.</li>
                    </ul>

                    <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                        O Algoritmo da Era 7 exige precisão e carisma! Aperte as <strong>Setas do Teclado</strong> na hora exata que passarem pela zona alvo para não flopar.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                        <div className="flex flex-col items-center">
                            <div className="w-full h-40 bg-slate-700/60 rounded-xl border border-slate-600 flex items-center justify-center text-slate-500 overflow-hidden relative shadow-inner">
                                <svg className="w-12 h-12 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path>
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                            </div>
                            <p className="text-center text-xs text-slate-400 mt-2 px-2">A febre das dancinhas</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="w-full h-40 bg-slate-700/60 rounded-xl border border-slate-600 flex items-center justify-center text-slate-500 overflow-hidden relative shadow-inner">
                                <svg className="w-12 h-12 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"></path>
                                </svg>
                            </div>
                            <p className="text-center text-xs text-slate-400 mt-2 px-2">O feed infinito vertical</p>
                        </div>
                    </div>

                    <button
                        onClick={() => {
                            setStarted(true);
                            startGame();
                        }}
                        className="btn-accent w-full py-4 text-xl font-bold rounded-xl transition-transform hover:scale-[1.01] shadow-lg"
                    >
                        Gravar Dancinha!
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="screen center-content" style={{ touchAction: 'none' }}>
            <button style={{ position: "absolute", top: "1rem", left: "1rem", zIndex: 10, padding: "0.5rem 1rem", fontSize: "0.85rem", opacity: 0.8 }} className="btn-outline" onClick={onExit}>Sair</button>
            <Card title="Era 7: Algoritmo de Dancinha (TikTok)">
                {isPlaying ? (
                    <div style={{ position: 'relative', height: '400px', width: '320px', margin: '0 auto', backgroundColor: '#0f172a', borderRadius: '8px', overflow: 'hidden', border: '2px solid #334155' }}>
                        {/* Status Bar */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 20, position: 'relative' }}>
                            <div>Score: <span style={{ color: 'var(--accent)' }}>{score}</span></div>
                            <div>Tempo: <span style={{ color: timeLeft <= 5 ? 'red' : 'white' }}>{timeLeft}s</span></div>
                            <div>Combo: <span style={{ color: combo > 10 ? '#fbbf24' : 'white' }}>x{combo}</span></div>
                        </div>

                        {/* Feedback Text */}
                        {feedback && (
                            <div style={{ position: 'absolute', top: '40%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: '2rem', fontWeight: 'bold', color: feedback.color, textShadow: '2px 2px 4px black', zIndex: 30, animation: 'pulse 0.2s' }}>
                                {feedback.msg}
                            </div>
                        )}

                        {/* Hit Zones (Targets) */}
                        <div style={{ position: 'absolute', top: `${HIT_ZONE_Y}%`, left: 0, width: '100%', display: 'flex', justifyContent: 'space-around', padding: '0 10px', zIndex: 10 }}>
                            {DIRS.map(dir => (
                                <div key={`target-${dir}`} style={{ width: '50px', height: '50px', borderRadius: '8px', border: `4px solid ${COLORS[dir]}`, opacity: 0.5, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.3)' }}>
                                    <span style={{ fontSize: '24px', opacity: 0.5 }}>{renderArrowIcon(dir)}</span>
                                </div>
                            ))}
                        </div>

                        {/* Falling Arrows */}
                        {renderArrows.map(arrow => {
                            const colIndex = DIRS.indexOf(arrow.dir);
                            // Calculando X baseado no número de colunas garantindo alinhamento com as Target Zones

                            // Simplificação par design responsivo das colunas dentro do contentor de 320px
                            const colWidth = (320 - 20) / 4;
                            const xOffset = 10 + (colIndex * colWidth) + (colWidth / 2) - 25;

                            return (
                                <div key={arrow.id} style={{
                                    position: 'absolute',
                                    top: `${arrow.y}%`,
                                    left: `${xOffset}px`,
                                    width: '50px',
                                    height: '50px',
                                    backgroundColor: COLORS[arrow.dir],
                                    borderRadius: '8px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
                                    opacity: arrow.missed ? 0.3 : 1
                                }}>
                                    <span style={{ fontSize: '24px', filter: 'drop-shadow(1px 1px 1px rgba(0,0,0,0.5))' }}>
                                        {renderArrowIcon(arrow.dir)}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                        <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: score > 1000 ? 'var(--accent)' : 'white' }}>
                            {score > 1000 ? "VIRALIZOU! 🚀" : "FLOPOU... 📉"}
                        </h2>
                        <div style={{ backgroundColor: 'rgba(51, 65, 85, 0.5)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
                            <p style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Score Final: <strong>{score}</strong></p>
                            <p>Combo Máximo: <strong>x{maxCombo}</strong></p>
                        </div>
                        <button onClick={concluir} className="btn-accent" style={{ fontSize: '1.2rem', padding: '1rem 2rem' }}>
                            Postar & Continuar
                        </button>
                    </div>
                )}
            </Card>
        </div>
    );
}
