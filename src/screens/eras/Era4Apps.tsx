import { useState, useEffect, useRef, useCallback } from 'react';
import { Card } from '../../components/Card';
import { GameState } from '../../state/gameState';

interface EraProps { state: GameState; onComplete: (decisoes?: Record<string, any>, upgrades?: any) => void; onExit: () => void; }

const GRAVITY = 0.2;
const JUMP_FORCE = -4.5;
const PIPE_SPEED = 3;
const PIPE_WIDTH = 50;
const PIPE_GAP = 150;
const BIRD_SIZE = 30;
const GAME_WIDTH = 320;
const GAME_HEIGHT = 480;
const SPAWN_RATE = 100; // frames between pipes

interface Pipe {
    x: number;
    topHeight: number;
    passed: boolean;
}

export function Era4Apps({ onComplete, onExit }: EraProps) {
    const [isPlaying, setIsPlaying] = useState(false);
    const [gameOver, setGameOver] = useState(false);
    const [victory, setVictory] = useState(false);
    const [score, setScore] = useState(0);

    const [birdPos, setBirdPos] = useState(GAME_HEIGHT / 2);
    const [pipes, setPipes] = useState<Pipe[]>([]);

    const requestRef = useRef<number>();

    // Mutable state for the game loop
    const stateRef = useRef({
        birdPos: GAME_HEIGHT / 2,
        birdVelocity: 0,
        pipes: [] as Pipe[],
        score: 0,
        isPlaying: false,
        isGameOver: false,
        frames: 0
    });

    const updateRender = () => {
        setBirdPos(stateRef.current.birdPos);
        setPipes([...stateRef.current.pipes]);
        setScore(stateRef.current.score);
    };

    const startGame = () => {
        setIsPlaying(true);
        setGameOver(false);
        setVictory(false);
        setScore(0);

        stateRef.current = {
            birdPos: GAME_HEIGHT / 2,
            birdVelocity: 0,
            pipes: [],
            score: 0,
            isPlaying: true,
            isGameOver: false,
            frames: 0
        };

        if (requestRef.current) cancelAnimationFrame(requestRef.current);
        requestRef.current = requestAnimationFrame(gameLoop);

        updateRender();
    };

    const jump = useCallback((e?: React.MouseEvent | React.TouchEvent | KeyboardEvent) => {
        // Prevent default to avoid scroll on tap/space if possible
        if (e && e.type === 'keydown' && (e as KeyboardEvent).code === 'Space') {
            e.preventDefault();
        }

        if (victory) return;

        if (!stateRef.current.isPlaying && !stateRef.current.isGameOver) {
            startGame();
            stateRef.current.birdVelocity = JUMP_FORCE;
        } else if (stateRef.current.isPlaying) {
            stateRef.current.birdVelocity = JUMP_FORCE;
        } else if (stateRef.current.isGameOver) {
            startGame();
        }
    }, [victory]);

    const gameOverHandler = () => {
        stateRef.current.isPlaying = false;
        stateRef.current.isGameOver = true;
        setIsPlaying(false);
        setGameOver(true);
        updateRender();
        if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };

    const victoryHandler = () => {
        stateRef.current.isPlaying = false;
        stateRef.current.isGameOver = false;
        setIsPlaying(false);
        setVictory(true);
        updateRender();
        if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };

    const gameLoop = useCallback(() => {
        const state = stateRef.current;
        if (!state.isPlaying) return;

        state.frames++;

        // Physics
        state.birdVelocity += GRAVITY;
        state.birdPos += state.birdVelocity;

        // Boundaries
        if (state.birdPos < 0) {
            state.birdPos = 0;
            state.birdVelocity = 0;
        }
        if (state.birdPos + BIRD_SIZE > GAME_HEIGHT) {
            state.birdPos = GAME_HEIGHT - BIRD_SIZE;
            gameOverHandler();
            return;
        }

        // Pipe Generation
        if (state.frames % SPAWN_RATE === 0 && state.frames > 0) {
            const minPipeHeight = 50;
            const maxPipeHeight = GAME_HEIGHT - PIPE_GAP - minPipeHeight;
            const topHeight = Math.floor(Math.random() * (maxPipeHeight - minPipeHeight + 1)) + minPipeHeight;

            state.pipes.push({
                x: GAME_WIDTH,
                topHeight,
                passed: false
            });
        }

        // Move Pipes
        state.pipes.forEach(pipe => {
            pipe.x -= PIPE_SPEED;
        });

        // Cleanup off-screen pipes
        state.pipes = state.pipes.filter(pipe => pipe.x + PIPE_WIDTH > 0);

        // Check Collisions and Score
        const hitboxPadding = 4;
        const birdRect = {
            left: 50 + hitboxPadding,
            right: 50 + BIRD_SIZE - hitboxPadding,
            top: state.birdPos + hitboxPadding,
            bottom: state.birdPos + BIRD_SIZE - hitboxPadding
        };

        for (let pipe of state.pipes) {
            // Score
            if (!pipe.passed && birdRect.left > pipe.x + PIPE_WIDTH) {
                pipe.passed = true;
                state.score += 1;

                if (state.score >= 10) {
                    victoryHandler();
                    return;
                }
            }

            // Collision
            const isColliding = (
                birdRect.right > pipe.x &&
                birdRect.left < pipe.x + PIPE_WIDTH &&
                (birdRect.top < pipe.topHeight || birdRect.bottom > pipe.topHeight + PIPE_GAP)
            );

            if (isColliding) {
                gameOverHandler();
                return;
            }
        }

        updateRender();
        requestRef.current = requestAnimationFrame(gameLoop);
    }, []);

    useEffect(() => {
        return () => {
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
        };
    }, []);

    // Keyboard controls
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.code === 'Space') {
                jump(e);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [jump]);

    const handleContinue = () => {
        onComplete({ appCriado: 'App Viral' });
    };

    const gameContainerStyle: React.CSSProperties = {
        position: 'relative',
        width: '100%',
        maxWidth: `${GAME_WIDTH}px`,
        height: `${GAME_HEIGHT}px`,
        backgroundColor: '#4ec0ca',
        overflow: 'hidden',
        margin: '0 auto',
        borderRadius: '8px',
        cursor: 'pointer',
        userSelect: 'none',
        touchAction: 'none', // Prevents scrolling on touch
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    };

    return (
        <div className="screen center-content">
            <button style={{ position: "absolute", top: "1rem", left: "1rem", zIndex: 10, padding: "0.5rem 1rem", fontSize: "0.85rem", opacity: 0.8 }} className="btn-outline" onClick={onExit}>Sair</button>
            <Card title="Era 5: App Viral - Flappy Clone">
                <p style={{ textAlign: 'center', marginBottom: '1rem' }}>
                    {victory ? 'O mundo está viciado no seu jogo!' : 'Crie o jogo mais viral do momento! Chegue a 10 pontos.'}
                </p>

                {victory ? (
                    <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                        <h2 style={{ fontSize: '2rem', color: 'var(--accent)', marginBottom: '1rem' }}>APP VIRAL! 🚀</h2>
                        <button onClick={handleContinue} className="btn-accent" style={{ fontSize: '1.2rem', padding: '1rem 2rem' }}>
                            Continuar
                        </button>
                    </div>
                ) : (
                    <div
                        style={gameContainerStyle}
                        onMouseDown={jump as any}
                        onTouchStart={jump as any}
                    >
                        <div style={{
                            position: 'absolute',
                            top: '10px',
                            width: '100%',
                            textAlign: 'center',
                            fontSize: '3rem',
                            fontWeight: 'bold',
                            color: 'white',
                            textShadow: '2px 2px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000',
                            zIndex: 20
                        }}>
                            {score}
                        </div>

                        <div style={{
                            position: 'absolute',
                            left: '50px',
                            top: `${birdPos}px`,
                            width: `${BIRD_SIZE}px`,
                            height: `${BIRD_SIZE}px`,
                            backgroundColor: '#f8d038',
                            borderRadius: '50%',
                            border: '2px solid #333',
                            zIndex: 10
                        }} />

                        {pipes.map((pipe, i) => (
                            <div key={i}>
                                {/* Top Pipe */}
                                <div style={{
                                    position: 'absolute',
                                    left: `${pipe.x}px`,
                                    top: 0,
                                    width: `${PIPE_WIDTH}px`,
                                    height: `${pipe.topHeight}px`,
                                    backgroundColor: '#73bf2e',
                                    border: '2px solid #333',
                                    borderTop: 'none'
                                }} />
                                {/* Bottom Pipe */}
                                <div style={{
                                    position: 'absolute',
                                    left: `${pipe.x}px`,
                                    top: `${pipe.topHeight + PIPE_GAP}px`,
                                    width: `${PIPE_WIDTH}px`,
                                    height: `${GAME_HEIGHT - pipe.topHeight - PIPE_GAP}px`,
                                    backgroundColor: '#73bf2e',
                                    border: '2px solid #333',
                                    borderBottom: 'none'
                                }} />
                            </div>
                        ))}

                        {!isPlaying && !gameOver && (
                            <div style={{
                                position: 'absolute',
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)',
                                textAlign: 'center',
                                color: 'white',
                                textShadow: '1px 1px 0 #000',
                                zIndex: 30,
                                width: '100%'
                            }}>
                                <h3 style={{ margin: 0, fontSize: '1.5rem' }}>Toque ou Espaço para Voar</h3>
                            </div>
                        )}
                        {gameOver && (
                            <div style={{
                                position: 'absolute',
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)',
                                textAlign: 'center',
                                color: 'white',
                                textShadow: '1px 1px 0 #000',
                                zIndex: 30,
                                width: '100%'
                            }}>
                                <h2 style={{ margin: 0, fontSize: '2rem', color: '#ff4444' }}>GAME OVER</h2>
                                <p style={{ marginTop: '0.5rem', fontSize: '1.2rem', textShadow: '1px 1px 0 #000' }}>Toque ou Espaço para Tentar Novamente</p>
                            </div>
                        )}
                    </div>
                )}
            </Card>
        </div>
    );
}

