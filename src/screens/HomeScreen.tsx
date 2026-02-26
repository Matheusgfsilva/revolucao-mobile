import React from 'react';
import {
    IconNokia, IconFlipPhone, IconRetroInsta, IconYouTube,
    IconIPhone, IconTwitter, IconFacebook, IconWhatsApp,
    IconModernPhone, IconNewInsta, IconTikTok, IconGemini, IconChatGPT
} from '../components/FloatingIcons';

interface HomeScreenProps {
    onNewGame: () => void;
    onContinue: () => void;
    hasSave: boolean;
    onUnlockAll: () => void;
}

export function HomeScreen({ onNewGame, onContinue, hasSave, onUnlockAll }: HomeScreenProps) {
    const [toastVisible, setToastVisible] = React.useState(false);

    const handleHiddenClick = (e: React.MouseEvent) => {
        if (e.shiftKey) {
            onUnlockAll();
            setToastVisible(true);
            setTimeout(() => setToastVisible(false), 3000);
        }
    };

    const playBeep = () => {
        try {
            const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.frequency.value = 800;
            osc.type = 'sine';
            osc.start();
            gain.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + 0.1);
            osc.stop(ctx.currentTime + 0.1);
        } catch (e) {
            console.error('Audio playback failed', e);
        }
    };

    const icons = [
        // Era Retro
        { id: 1, Component: IconNokia, size: 60, top: '10%', left: '10%', delay: '0s', duration: '7s', onMouseEnter: playBeep },
        { id: 2, Component: IconFlipPhone, size: 55, top: '25%', left: '85%', delay: '1s', duration: '6s' },
        { id: 3, Component: IconRetroInsta, size: 50, top: '75%', left: '12%', delay: '2s', duration: '8s' },
        { id: 4, Component: IconYouTube, size: 55, top: '82%', left: '80%', delay: '3s', duration: '9s' },

        // Era Smartphone
        { id: 5, Component: IconIPhone, size: 65, top: '15%', left: '40%', delay: '0.5s', duration: '6.5s' },
        { id: 6, Component: IconTwitter, size: 45, top: '45%', left: '5%', delay: '1.5s', duration: '5.5s' },
        { id: 7, Component: IconFacebook, size: 50, top: '65%', left: '88%', delay: '2.5s', duration: '7.5s' },
        { id: 8, Component: IconWhatsApp, size: 45, top: '88%', left: '42%', delay: '0.2s', duration: '5s' },

        // Era Atual e IA
        { id: 9, Component: IconModernPhone, size: 70, top: '55%', left: '25%', delay: '1.2s', duration: '6.2s' },
        { id: 10, Component: IconNewInsta, size: 50, top: '35%', left: '72%', delay: '0.8s', duration: '5.8s' },
        { id: 11, Component: IconTikTok, size: 45, top: '78%', left: '55%', delay: '1.8s', duration: '6.8s' },
        { id: 12, Component: IconGemini, size: 65, top: '48%', left: '78%', delay: '2.2s', duration: '5.2s', className: 'gemini-icon' },
        { id: 13, Component: IconChatGPT, size: 55, top: '28%', left: '22%', delay: '3.5s', duration: '7.2s' },
    ];

    return (
        <div className="home-container">
            {icons.map((icon) => {
                const IconComponent = icon.Component;
                return (
                    <div
                        key={icon.id}
                        className={`floating-icon ${icon.className || ''}`}
                        style={{
                            top: icon.top,
                            left: icon.left,
                            '--float-delay': icon.delay,
                            '--float-duration': icon.duration,
                        } as React.CSSProperties}
                        onMouseEnter={icon.onMouseEnter}
                    >
                        <IconComponent />
                    </div>
                );
            })}

            <div className="home-content">
                <h1 className="home-title">Revolução Mobile e Redes Sociais</h1>
                <p className="home-subtitle">Da cobrinha às inteligências artificiais: embarque na linha do tempo do engajamento digital.</p>

                <div className="home-buttons">
                    <button onClick={onNewGame} className="btn-glass btn-primary-glass">
                        {hasSave ? 'Reiniciar Revolução' : 'Iniciar Revolução'}
                    </button>
                    {hasSave && (
                        <button onClick={onContinue} className="btn-glass">
                            Continuar Jornada
                        </button>
                    )}
                    <button
                        onClick={() => alert('Configurações do Jogo: Em breve você poderá ajustar sons e efeitos aqui!')}
                        className="btn-glass"
                    >
                        Configurações
                    </button>
                </div>
            </div>

            {/* Hidden Dev Button */}
            <button
                onClick={handleHiddenClick}
                style={{
                    position: 'fixed',
                    right: '10px',
                    bottom: '10px',
                    width: '12px',
                    height: '12px',
                    backgroundColor: 'rgba(255,255,255,0.2)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '2px',
                    cursor: 'default',
                    zIndex: 9999,
                    opacity: 0.2
                }}
                aria-hidden="true"
            />

            {toastVisible && (
                <div style={{
                    position: 'fixed',
                    bottom: '30px',
                    right: '10px',
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    color: '#10b981',
                    padding: '8px 12px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    zIndex: 9999,
                    boxShadow: '0 2px 10px rgba(0,0,0,0.5)',
                    transition: 'opacity 0.3s'
                }}>
                    Modo Dev: Todas as eras desbloqueadas!
                </div>
            )}
        </div>
    );
}
