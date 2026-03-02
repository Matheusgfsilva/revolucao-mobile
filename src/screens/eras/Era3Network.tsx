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
                    { src: 'https://thumbs.dreamstime.com/b/uma-mulher-tenta-pegar-um-sinal-m%C3%B3vel-segurando-seu-smartphone-de-celular-levantando-para-o-c%C3%A9u-185156553.jpg?w=400', caption: 'Levantando o celular para pegar sinal...' },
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
