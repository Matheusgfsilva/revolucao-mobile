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
                    { src: 'https://media.discordapp.net/attachments/1474150639650214095/1478107370612588585/cobrinha_jogo.jpg?ex=69a73243&is=69a5e0c3&hm=7e7be91c2c793325e69f40e2600326955f54ed089619bc1c5bc4150e5ee7b161&=&format=webp&width=267&height=153', caption: 'Interface clássica do Snake' },
                    { src: 'https://images-ext-1.discordapp.net/external/0Nz-gwtdHiqaYpWkwFEtu7owCOmI7tdtUW7FCCuYD6g/https/www.leocelulares.com.br/image/cache/catalog/celulares/NOKIA/1100%25202-500x500-product_popup.jpg?format=webp&width=450&height=450', caption: 'Nokia 1100, resistente e confiável' }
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
