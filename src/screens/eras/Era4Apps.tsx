import { useState, useEffect, useRef, useCallback } from 'react';
import { Card } from '../../components/Card';
import { GameState } from '../../state/gameState';
import { Era4MinigameIntro } from './Era4MinigameIntro';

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

import { EraHistoricalIntro } from '../../components/EraHistoricalIntro';

export function Era4Apps({ onComplete, onExit }: EraProps) {
    const [step, setStep] = useState<'eraIntro' | 'minigameIntro' | 'game'>('eraIntro');
    const [isPlaying, setIsPlaying] = useState(false);
    const [gameOver, setGameOver] = useState(false);
    const [victory, setVictory] = useState(false);
    const [score, setScore] = useState(0);

    const [birdPos, setBirdPos] = useState(GAME_HEIGHT / 2);
    const [birdAngle, setBirdAngle] = useState(0);
    const [pipes, setPipes] = useState<Pipe[]>([]);

    const requestRef = useRef<number>();

    // Mutable state for the game loop
    const stateRef = useRef({
        birdPos: GAME_HEIGHT / 2,
        birdVelocity: 0,
        birdAngle: 0,
        pipes: [] as Pipe[],
        score: 0,
        isPlaying: false,
        isGameOver: false,
        timeElapsed: 0,
        lastTime: 0
    });

    const fnsRef = useRef({
        updateRender: () => { },
        gameOverHandler: () => { },
        victoryHandler: () => { },
        startGame: () => { }
    });

    fnsRef.current.updateRender = () => {
        setBirdPos(stateRef.current.birdPos);
        setBirdAngle(stateRef.current.birdAngle);
        setPipes([...stateRef.current.pipes]);
        setScore(stateRef.current.score);
    };

    fnsRef.current.gameOverHandler = () => {
        stateRef.current.isPlaying = false;
        stateRef.current.isGameOver = true;
        setIsPlaying(false);
        setGameOver(true);
        fnsRef.current.updateRender();
        if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };

    fnsRef.current.victoryHandler = () => {
        stateRef.current.isPlaying = false;
        stateRef.current.isGameOver = false;
        setIsPlaying(false);
        setVictory(true);
        fnsRef.current.updateRender();
        if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };

    const gameLoop = useCallback((currentTime: number) => {
        const state = stateRef.current;
        if (!state.isPlaying) return;

        // Calculate delta time in seconds, capped to avoid huge jumps if tab is inactive
        let deltaTime = (currentTime - state.lastTime) / 1000;
        if (deltaTime > 0.1) deltaTime = 0.1;
        state.lastTime = currentTime;

        // Physics scale based on a target 60FPS (where delta time is ~0.016)
        const fpsScale = deltaTime * 60;

        state.timeElapsed += deltaTime;

        // Physics
        state.birdVelocity += GRAVITY * fpsScale;
        state.birdPos += state.birdVelocity * fpsScale;

        // Calculate target angle based on velocity
        let targetAngle = 0;
        if (state.birdVelocity < 0) {
            targetAngle = -25;
        } else {
            const mappedAngle = (state.birdVelocity / 8) * 90;
            targetAngle = Math.min(mappedAngle, 90);
        }

        // Lerp angle for smooth rotation
        const rotationSmoothFactor = state.birdVelocity < 0 ? 0.3 : 0.1;
        state.birdAngle = state.birdAngle + (targetAngle - state.birdAngle) * rotationSmoothFactor * fpsScale;

        // Boundaries
        if (state.birdPos < 0) {
            state.birdPos = 0;
            state.birdVelocity = 0;
        }
        if (state.birdPos + BIRD_SIZE > GAME_HEIGHT) {
            state.birdPos = GAME_HEIGHT - BIRD_SIZE;
            fnsRef.current.gameOverHandler();
            return;
        }

        // Pipe Generation
        if (state.timeElapsed >= (SPAWN_RATE / 60)) {
            state.timeElapsed -= (SPAWN_RATE / 60);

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
            pipe.x -= PIPE_SPEED * fpsScale;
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
                    fnsRef.current.victoryHandler();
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
                fnsRef.current.gameOverHandler();
                return;
            }
        }

        fnsRef.current.updateRender();
        requestRef.current = requestAnimationFrame(gameLoop);
    }, []);

    fnsRef.current.startGame = () => {
        setIsPlaying(true);
        setGameOver(false);
        setVictory(false);
        setScore(0);

        stateRef.current = {
            birdPos: GAME_HEIGHT / 2,
            birdVelocity: 0,
            birdAngle: 0,
            pipes: [],
            score: 0,
            isPlaying: true,
            isGameOver: false,
            timeElapsed: 0,
            lastTime: performance.now()
        };

        if (requestRef.current) cancelAnimationFrame(requestRef.current);
        requestRef.current = requestAnimationFrame(gameLoop);

        fnsRef.current.updateRender();
    };

    const jump = useCallback((e?: React.MouseEvent | React.TouchEvent | KeyboardEvent) => {
        // Prevent default to avoid scroll on tap/space if possible
        if (e && e.type === 'keydown' && (e as KeyboardEvent).code === 'Space') {
            e.preventDefault();
        }

        if (victory) return;

        if (step !== 'game') return;

        if (!stateRef.current.isPlaying && !stateRef.current.isGameOver) {
            fnsRef.current.startGame();
            stateRef.current.birdVelocity = JUMP_FORCE;
        } else if (stateRef.current.isPlaying) {
            stateRef.current.birdVelocity = JUMP_FORCE;
        } else if (stateRef.current.isGameOver) {
            fnsRef.current.startGame();
        }
    }, [victory, step]);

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

    if (step === 'eraIntro') {
        return (
            <EraHistoricalIntro
                title="Era 4: A Revolução da App Store"
                years="2008–2013"
                description={
                    <>
                        <p>Em 2008, a Apple lançou a App Store e inaugurou uma nova fase da revolução mobile. Pela primeira vez, qualquer desenvolvedor podia criar e distribuir aplicativos para milhões de pessoas ao redor do mundo. O celular deixou de ser apenas um aparelho com funções fixas e passou a ser uma plataforma em constante expansão.</p>
                        <ul style={{ listStyleType: 'disc' }}>
                            <li>Surgimento da economia dos aplicativos e dos desenvolvedores independentes.</li>
                            <li>Jogos simples e viciantes ganharam popularidade global.</li>
                            <li>Modelo "gratuito com anúncios" ou compras internas começou a dominar.</li>
                            <li>O celular passou a ser também um console portátil de bolso.</li>
                        </ul>
                        <p>Nessa era, jogos como Flappy Bird mostraram o poder da viralização na App Store. Criado por um desenvolvedor independente, o jogo se tornou um fenômeno mundial com mecânica simples, mas extremamente viciante — provando que, na nova economia mobile, ideias simples podiam alcançar milhões de usuários em poucos dias.</p>
                    </>
                }
                images={[
                    { src: 'data:image/jpeg;base64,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', caption: 'Lançamento da App Store em 2008' },
                    { src: 'https://upload.wikimedia.org/wikipedia/en/0/0a/Flappy_Bird_icon.png', caption: 'A febre do Flappy Bird' }
                ]}
                onStart={() => setStep('minigameIntro')}
                onExit={onExit}
            />
        );
    }

    if (step === 'minigameIntro') {
        return (
            <Era4MinigameIntro
                onStart={() => setStep('game')}
                onBack={() => setStep('eraIntro')}
            />
        );
    }

    return (
        <div className="screen center-content">
            <button style={{ position: "absolute", top: "1rem", left: "1rem", zIndex: 10, padding: "0.5rem 1rem", fontSize: "0.85rem", opacity: 0.8 }} className="btn-outline" onClick={onExit}>Sair</button>
            <Card title="Era 4: App Viral - Flappy Clone">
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
                        onClick={jump as any}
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
                            zIndex: 10,
                            backgroundImage: `url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACIAAAAYBAMAAABtiDI6AAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JQAAgIMAAPn/AACA6QAAdTAAAOpgAAA6mAAAF2+SX8VGAAAAG1BMVEUAAABTOEb614z6+vr4tzPX5sz8OADggCz///+gdOUrAAAAAXRSTlMAQObYZgAAAAFiS0dECIbelXoAAAAJcEhZcwAACxMAAAsTAQCanBgAAAAHdElNRQfjAwwAAhPn+iW4AAAAaUlEQVQY04XR0Q3AIAgEUFa4FVjBFVihK7iC6/dE2tqi6f3dS8SIIh54ZMpXAFVFKdgLuxnhoSRgpxyEoCQw+5eeoI34rcUpXrIQJSgF1YOFjMmtod4bySKsPbgOrUQwbFpslpg+/8RLTmK0NnWK1qPLAAAAJXRFWHRkYXRlOmNyZWF0ZQAyMDE5LTAzLTExVDE4OjAyOjE5KzA2OjAw4So5wwAAACV0RVh0ZGF0ZTptb2RpZnkAMjAxOS0wMy0xMVQxODowMjoxOSswNjowMJB3gX8AAAAASUVORK5CYII=')`,
                            backgroundSize: 'contain',
                            backgroundRepeat: 'no-repeat',
                            backgroundPosition: 'center',
                            imageRendering: 'pixelated',
                            transform: `rotate(${birdAngle}deg)`,
                            transition: 'transform 0.05s linear'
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

