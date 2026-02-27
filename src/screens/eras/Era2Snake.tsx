import { useState, useEffect, useCallback, useRef } from 'react';
import { Card } from '../../components/Card';
import { GameState } from '../../state/gameState';
import { EraHistoricalIntro } from '../../components/EraHistoricalIntro';
import { Era2MinigameIntro } from './Era2MinigameIntro';

interface EraProps { state: GameState; onComplete: (decisoes?: Record<string, any>, upgrades?: any) => void; onExit: () => void; }

const GRID_SIZE = 12;
const WIN_CONDITION = 15;

export function Era2Snake({ onComplete, onExit }: EraProps) {
    const [step, setStep] = useState<'eraIntro' | 'minigameIntro' | 'game'>('eraIntro');
    const [isPlaying, setIsPlaying] = useState(false);

    const [snake, setSnake] = useState([{ x: 5, y: 5 }]);
    const [food, setFood] = useState({ x: 8, y: 5 });

    const [dir, setDir] = useState({ x: 1, y: 0 });
    // Fila de inputs para evitar múltiplas mudanças de direção no mesmo tick
    const inputQueue = useRef<{ x: number, y: number }[]>([]);

    // Armazena a última direção PROCESSADA no tick, vital para não deixar inverter
    const lastProcessedDir = useRef({ x: 1, y: 0 });

    const [gameOver, setGameOver] = useState(false);
    const [victory, setVictory] = useState(false);
    const [score, setScore] = useState(0); // number of apples

    const reset = () => {
        setSnake([{ x: 5, y: 5 }]);
        setFood({ x: 8, y: 5 });
        setDir({ x: 1, y: 0 });
        inputQueue.current = [];
        lastProcessedDir.current = { x: 1, y: 0 };
        setGameOver(false);
        setVictory(false);
        setScore(0);
        setIsPlaying(false);
    };

    const handleStartPlaying = () => {
        setIsPlaying(true);
    };

    const pushInput = (newDir: { x: number, y: number }) => {
        handleStartPlaying();
        // Para evitar espamar a mesma direção
        const lastInQueue = inputQueue.current.length > 0 ? inputQueue.current[inputQueue.current.length - 1] : lastProcessedDir.current;

        // Impede inverter a direção imediatamente ou colocar a mesma direção dupla na fila
        if (newDir.x === lastInQueue.x && newDir.y === lastInQueue.y) return;
        if (newDir.x !== 0 && newDir.x === -lastInQueue.x) return;
        if (newDir.y !== 0 && newDir.y === -lastInQueue.y) return;

        inputQueue.current.push(newDir);
    };

    // Mutable refs to track time and allow moving away from setInterval
    const loopState = useRef({
        lastTime: 0,
        timeElapsed: 0,
        tickRate: 200
    });

    const requestRef = useRef<number>();

    const move = useCallback(() => {
        if (gameOver || victory || step !== 'game' || !isPlaying) return;

        // Consome 1 input da fila
        let currentDir = dir;
        if (inputQueue.current.length > 0) {
            currentDir = inputQueue.current.shift()!;
            setDir(currentDir);
        }

        lastProcessedDir.current = currentDir;

        const head = { ...snake[0] };
        head.x += currentDir.x;
        head.y += currentDir.y;

        // Collision: Wall
        if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
            setGameOver(true);
            return;
        }
        // Collision: Self
        if (snake.some(segment => segment.x === head.x && segment.y === head.y)) {
            setGameOver(true);
            return;
        }

        const newSnake = [head, ...snake];

        // Food
        if (head.x === food.x && head.y === food.y) {
            const newScore = score + 1;
            setScore(newScore);

            if (newScore >= WIN_CONDITION) {
                setVictory(true);
            } else {
                // Sorteia nova comida que não esteja em cima da cobra
                let newFood = { x: 0, y: 0 };
                while (true) {
                    newFood = {
                        x: Math.floor(Math.random() * GRID_SIZE),
                        y: Math.floor(Math.random() * GRID_SIZE),
                    };
                    if (!newSnake.some(s => s.x === newFood.x && s.y === newFood.y)) {
                        break;
                    }
                }
                setFood(newFood);
            }
        } else {
            newSnake.pop(); // Remove tail if no food eaten
        }
        setSnake(newSnake);
    }, [snake, dir, food, gameOver, victory, step, score, isPlaying]);

    const gameLoop = useCallback((currentTime: number) => {
        if (!loopState.current.lastTime) loopState.current.lastTime = currentTime;

        let deltaTime = currentTime - loopState.current.lastTime;
        loopState.current.lastTime = currentTime;

        loopState.current.timeElapsed += deltaTime;

        if (loopState.current.timeElapsed >= loopState.current.tickRate) {
            loopState.current.timeElapsed -= loopState.current.tickRate;
            move();
        }

        requestRef.current = requestAnimationFrame(gameLoop);
    }, [move]);

    useEffect(() => {
        if (step === 'game' && isPlaying && !gameOver && !victory) {
            loopState.current.lastTime = performance.now();
            requestRef.current = requestAnimationFrame(gameLoop);
        }
        return () => {
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
        }
    }, [step, isPlaying, gameOver, victory, gameLoop]);

    useEffect(() => {
        loopState.current.tickRate = Math.max(80, 200 - (score * 5));
    }, [score]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (step !== 'game') return;
            handleStartPlaying();
            switch (e.key) {
                case 'ArrowUp': pushInput({ x: 0, y: -1 }); e.preventDefault(); break;
                case 'ArrowDown': pushInput({ x: 0, y: 1 }); e.preventDefault(); break;
                case 'ArrowLeft': pushInput({ x: -1, y: 0 }); e.preventDefault(); break;
                case 'ArrowRight': pushInput({ x: 1, y: 0 }); e.preventDefault(); break;
            }
        };
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [step]);

    if (step === 'eraIntro') {
        return (
            <EraHistoricalIntro
                title="Jogos Simples e Snake"
                years="2000–2007"
                description={
                    <>
                        <p>Com a melhoria das telas (agora com algumas cores ou pixels mais nítidos), jogar no celular para "passar o tempo" explodiu.</p>
                        <ul style={{ listStyleType: 'disc' }}>
                            <li>Jogos embarcados diretamente na memória, como o famosíssimo <strong>Snake</strong> (Jogo da Cobrinha).</li>
                            <li>Baterias que duravam dias (ou até uma semana inteira).</li>
                            <li>Aparelhos robustos e resistentes a quedas.</li>
                            <li>A cultura do recorde pessoal e de passar o celular para o amigo tentar quebrar sua pontuação.</li>
                        </ul>
                        <p>A <strong>Nokia</strong> era a gigante intocável, com modelos como o Nokia 1100, um dos mais vendidos da história.</p>
                    </>
                }
                images={[
                    { src: 'data:image/jpeg;base64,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', caption: 'Interface clássica do Snake' },
                    { src: 'https://www.leocelulares.com.br/image/cache/catalog/celulares/NOKIA/1100%202-500x500-product_popup.jpg', caption: 'Nokia 1100, resistente e confiável' }
                ]}
                onStart={() => setStep('minigameIntro')}
                onExit={onExit}
            />
        );
    }

    if (step === 'minigameIntro') {
        return (
            <Era2MinigameIntro
                onStart={() => setStep('game')}
                onBack={() => setStep('eraIntro')}
            />
        );
    }

    return (
        <div className="screen center-content">
            <button style={{ position: "absolute", top: "1rem", left: "1rem", zIndex: 10, padding: "0.5rem 1rem", fontSize: "0.85rem", opacity: 0.8 }} className="btn-outline" onClick={onExit}>Sair</button>
            <Card title="Era 2: Cobrinha Clássica">
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 1rem', marginBottom: '1rem' }}>
                    <p style={{ fontWeight: 'bold' }}>Maçãs: <span style={{ color: 'var(--danger)' }}>{score}</span> / {WIN_CONDITION}</p>
                    <p style={{ color: 'var(--text-muted)' }}>Score: {score * 10}</p>
                </div>

                <div
                    className="snake-grid"
                    style={{ position: 'relative', cursor: 'pointer' }}
                    onClick={handleStartPlaying}
                    onTouchStart={handleStartPlaying}
                >
                    {!isPlaying && !gameOver && !victory && (
                        <div style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: 'rgba(0, 0, 0, 0.5)',
                            color: 'white',
                            textAlign: 'center',
                            fontWeight: 'bold',
                            zIndex: 10,
                            borderRadius: '8px'
                        }}>
                            Toque ou aperte uma tecla<br />para começar
                        </div>
                    )}
                    {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
                        const x = i % GRID_SIZE;
                        const y = Math.floor(i / GRID_SIZE);
                        const isHead = snake[0].x === x && snake[0].y === y;
                        const isBody = snake.some((s, idx) => idx !== 0 && s.x === x && s.y === y);
                        const isFood = food.x === x && food.y === y && !victory;

                        let cls = 'snake-cell ';
                        if (isHead) cls += 'snake-head';
                        else if (isBody) cls += 'snake-body';
                        else if (isFood) cls += 'snake-food';
                        return <div key={i} className={cls} />;
                    })}
                </div>

                {gameOver && !victory && (
                    <div style={{ marginTop: '1rem' }}>
                        <p style={{ color: 'var(--danger)', fontWeight: 'bold', fontSize: '1.25rem', marginBottom: '1rem' }}>Game Over!</p>
                        <button onClick={reset} className="btn-outline">Tentar Novamente</button>
                    </div>
                )}

                {victory && (
                    <div style={{ marginTop: '1rem' }}>
                        <p style={{ color: 'var(--accent)', fontWeight: 'bold', fontSize: '1.25rem', marginBottom: '1rem' }}>Você venceu!</p>
                        <button onClick={() => onComplete()} className="btn-accent" style={{ padding: '0.75rem 2rem' }}>Avançar Era</button>
                    </div>
                )}

                {!gameOver && !victory && (
                    <div className="mobile-dpad">
                        <button className="dpad-up btn-outline" onClick={() => pushInput({ x: 0, y: -1 })}>▲</button>
                        <button className="dpad-left btn-outline" onClick={() => pushInput({ x: -1, y: 0 })}>◀</button>
                        <button className="dpad-right btn-outline" onClick={() => pushInput({ x: 1, y: 0 })}>▶</button>
                        <button className="dpad-down btn-outline" onClick={() => pushInput({ x: 0, y: 1 })}>▼</button>
                    </div>
                )}
            </Card>
        </div>
    );
}
