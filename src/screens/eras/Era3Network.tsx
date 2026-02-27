import { useState, useRef, useEffect } from 'react';
import { Card } from '../../components/Card';
import { GameState } from '../../state/gameState';
import { EraHistoricalIntro } from '../../components/EraHistoricalIntro';
import { Era3MinigameIntro } from './Era3MinigameIntro';

interface EraProps { state: GameState; onComplete: (decisoes?: Record<string, any>, upgrades?: any) => void; onExit: () => void; }

export function Era3Network({ onComplete, onExit }: EraProps) {
    const [step, setStep] = useState<'eraIntro' | 'minigameIntro' | 'game'>('eraIntro');
    const [pos, setPos] = useState({ x: 150, y: 150 });
    const [isDragging, setIsDragging] = useState(false);
    const [hasMoved, setHasMoved] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const [target, setTarget] = useState({ x: 150, y: 150 });
    const [signal, setSignal] = useState(0);
    const [maxSignalAchieved, setMaxSignalAchieved] = useState(false);
    const initializedRef = useRef(false);

    useEffect(() => {
        if (!initializedRef.current && containerRef.current && step === 'game') {
            initializedRef.current = true;
            const rect = containerRef.current.getBoundingClientRect();
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            let targetX, targetY, dist;
            do {
                targetX = Math.random() * (rect.width - 60) + 30;
                targetY = Math.random() * (rect.height - 60) + 30;
                dist = Math.hypot(centerX - targetX, centerY - targetY);
            } while (dist < 150);

            setTarget({ x: targetX, y: targetY });
            setPos({ x: centerX, y: centerY }); // Centraliza inicialmente
        }
    }, [step]);

    useEffect(() => {
        if (!initializedRef.current) return; // Evita que ganhe instantaneamente na primeira renderização

        const dist = Math.hypot(pos.x - target.x, pos.y - target.y);
        let currentSignal = 0;
        if (dist < 40) currentSignal = 4;
        else if (dist < 100) currentSignal = 3;
        else if (dist < 200) currentSignal = 2;
        else if (dist < 350) currentSignal = 1;

        setSignal(currentSignal);

        if (currentSignal === 4 && hasMoved) {
            setMaxSignalAchieved(true);
        }
    }, [pos, target, hasMoved]);

    const updatePos = (e: React.PointerEvent<HTMLDivElement>) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        let x = e.clientX - rect.left;
        let y = e.clientY - rect.top;

        x = Math.max(0, Math.min(x, rect.width));
        y = Math.max(0, Math.min(y, rect.height));

        setPos({ x, y });
    };

    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
        if (maxSignalAchieved) return;
        setIsDragging(true);
        containerRef.current?.setPointerCapture(e.pointerId);
        updatePos(e);
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (isDragging && !maxSignalAchieved) {
            if (!hasMoved) setHasMoved(true);
            updatePos(e);
        }
    };

    const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
        setIsDragging(false);
        containerRef.current?.releasePointerCapture(e.pointerId);
    };

    if (step === 'eraIntro') {
        return (
            <EraHistoricalIntro
                title="Internet 2G / 3G e Quedas de Sinal"
                years="2003–2010"
                description={
                    <>
                        <p>A internet nos aparelhos celulares começou a se tornar mais presente, porém as conexões eram muito lentas e instáveis.</p>
                        <ul style={{ listStyleType: 'disc' }}>
                            <li>O ícone "E" (EDGE) ou "3G" no topo da tela simbolizava esperança.</li>
                            <li>Quedas frequentes de sinal e lentidão ao carregar qualquer página básica.</li>
                            <li>A "caça ao sinal" exigia levantar o celular para o alto ou encostar na janela.</li>
                        </ul>
                        <p>Em 2007, o lançamento do primeiro iPhone marcou uma ruptura definitiva com os celulares tradicionais. Ao introduzir uma tela sensível ao toque em larga escala e eliminar o teclado físico como elemento central, o iPhone consolidou o conceito moderno de smartphone e redefiniu a experiência de navegação móvel.</p>
                    </>
                }
                images={[
                    { src: 'data:image/jpeg;base64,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', caption: 'Levantando o celular para pegar sinal...' },
                    { src: 'https://www.meliuz.com.br/blog/wp-content/uploads/2014/01/iphone-3gs.jpg', caption: 'Lançamento do primeiro iPhone em 2007' }
                ]}
                onStart={() => setStep('minigameIntro')}
                onExit={onExit}
            />
        );
    }

    if (step === 'minigameIntro') {
        return (
            <Era3MinigameIntro
                onStart={() => setStep('game')}
                onBack={() => setStep('eraIntro')}
            />
        );
    }

    return (
        <div className="screen" style={{ width: '100%', flex: 1, display: 'flex', flexDirection: 'column', marginTop: '2.5rem' }}>
            <button style={{ position: "absolute", top: "1rem", left: "1rem", zIndex: 10, padding: "0.5rem 1rem", fontSize: "0.85rem", opacity: 0.8 }} className="btn-outline" onClick={onExit}>Sair</button>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', width: '100%' }}>
                <Card title="Era 3: Caça ao Sinal">
                    <p style={{ textAlign: 'center' }}>Encontre o local com melhor sinal! Arraste o celular pelo mapa.</p>

                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
                        <div style={{
                            display: 'flex', gap: '4px', height: '24px', alignItems: 'flex-end',
                            padding: '4px 6px', background: '#333', borderRadius: '4px'
                        }}>
                            {[0, 1, 2, 3].map(i => (
                                <div key={i} style={{
                                    width: '8px',
                                    height: `${(i + 1) * 20}%`,
                                    backgroundColor: signal > i ? '#0f0' : '#555',
                                    transition: 'background-color 0.2s',
                                    borderRadius: '1px'
                                }} />
                            ))}
                        </div>
                    </div>

                    <div
                        ref={containerRef}
                        onPointerDown={handlePointerDown}
                        onPointerMove={handlePointerMove}
                        onPointerUp={handlePointerUp}
                        onPointerCancel={handlePointerUp}
                        style={{
                            width: '100%',
                            height: '60vh', // Ocupa uma área bem maior na tela
                            minHeight: '400px',
                            backgroundColor: '#1E293B',
                            position: 'relative',
                            overflow: 'hidden',
                            borderRadius: '8px',
                            touchAction: 'none',
                            cursor: isDragging ? 'grabbing' : 'grab',
                            border: '2px solid #334155'
                        }}
                    >
                        {/* Se não inicializou ainda, escondemos o celular pra evitar flicker visual */}
                        <div style={{
                            position: 'absolute',
                            left: pos.x,
                            top: pos.y,
                            transform: 'translate(-50%, -50%)',
                            fontSize: '3.5rem', // Celular um pouco maior também
                            transition: isDragging ? 'none' : 'all 0.1s ease',
                            userSelect: 'none',
                            pointerEvents: 'none', // O contêiner pai gerencia os eventos
                            opacity: initializedRef.current ? 1 : 0
                        }}>
                            📱
                        </div>
                    </div>

                    <div style={{ marginTop: '1.5rem', height: '60px', textAlign: 'center' }}>
                        {maxSignalAchieved && (
                            <div style={{ animation: 'fadeIn 0.5s ease-in' }}>
                                <h3 style={{ color: '#0f0', marginBottom: '1rem', textShadow: '0 0 10px rgba(0,255,0,0.5)' }}>SINAL MÁXIMO!</h3>
                                <button onClick={() => onComplete()} className="btn-accent" style={{ padding: '0.75rem 2rem', fontSize: '1.2rem' }}>Avançar Era</button>
                            </div>
                        )}
                    </div>
                </Card>
            </div>
        </div>
    );
}
