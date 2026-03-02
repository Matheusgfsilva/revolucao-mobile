import { useState, useEffect } from 'react';
import { GameState } from '../state/gameState';
import { ProgressBar } from '../components/ProgressBar';
import { useFacebookProfile } from '../hooks/useFacebookProfile';
import { FacebookProfileCard } from '../components/FacebookProfileCard';

interface MapScreenProps {
    state: GameState;
    onSelectEra: (eraId: number) => void;
    onReset: () => void;
}

const TOTAL_ERAS = 8; // 7 Jogáveis + 1 Final IA

export function MapScreen({ state, onSelectEra, onReset }: MapScreenProps) {
    const { getFacebookProfile } = useFacebookProfile();
    const [fbProfile, setFbProfile] = useState(getFacebookProfile());

    // Effect to catch profile changes when state (e.g., era) changes
    useEffect(() => {
        setFbProfile(getFacebookProfile());
    }, [state.era]);

    const handleLocalReset = () => {
        onReset(); // Calls the central App.tsx reset which clears localStorage
        setFbProfile(null); // Forces UI to drop the card immediately
    };

    const eras = [
        { id: 1, name: 'T9 & SMS' },
        { id: 2, name: 'Cobrinha' },
        { id: 3, name: 'Caça ao Sinal' },
        { id: 4, name: 'App Store' },
        { id: 5, name: 'Criar Perfil' },
        { id: 6, name: 'Filtros Instagram' },
        { id: 7, name: 'Algoritmo TikTok' },
        { id: 8, name: 'IA & Fake News (Final)' },
    ];

    const overallProgress = ((state.maxEraUnlocked - 1) / TOTAL_ERAS) * 100;

    return (
        <div className="map-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start', width: '100%', minHeight: '100vh', padding: '1rem' }}>

            <div className="map-content-grid" style={{ width: '100%', maxWidth: '1200px' }}>
                <div className="map-left-column" />
                <div className="map-center-column">
                    <div className="card" style={{ margin: 0 }}>
                        <h1 className="home-title" style={{ fontSize: '2.4rem', marginBottom: '0.5rem', textAlign: 'center' }}>Evolução Mobile</h1>
                        <p style={{ textAlign: 'center', marginBottom: '1.5rem', color: '#cbd5e1', fontWeight: 500 }}>Progresso da Simulação</p>

                        <div style={{ padding: '0 0.5rem' }}>
                            <ProgressBar progress={overallProgress} />
                        </div>

                        <div style={{ marginTop: '2.5rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                            {eras.map((era) => {
                                const unlocked = state.maxEraUnlocked >= era.id;
                                const isCurrent = era.id === state.maxEraUnlocked;

                                return (
                                    <button
                                        key={era.id}
                                        disabled={!unlocked}
                                        onClick={() => onSelectEra(era.id)}
                                        className={`map-btn ${isCurrent ? 'active-era' : ''}`}
                                    >
                                        <div className="map-btn-content">
                                            <div className="map-era-number">{era.id}</div>
                                            <span>{era.name}</span>
                                        </div>
                                        <span className="map-era-status">
                                            {!unlocked ? 'Bloqueada 🔒' : (isCurrent ? 'Em Andamento 🔥' : 'Concluída ✅')}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        {state.maxEraUnlocked <= TOTAL_ERAS && (
                            <div style={{ marginTop: '3rem', textAlign: 'center' }}>
                                <button
                                    onClick={handleLocalReset}
                                    className="btn-glass"
                                    style={{
                                        borderColor: 'rgba(239, 68, 68, 0.3)',
                                        color: '#fca5a5',
                                        padding: '0.6rem 1.2rem',
                                        fontSize: '0.9rem'
                                    }}
                                >
                                    Resetar Jornada
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {fbProfile && (
                    <div className="map-right-column">
                        <FacebookProfileCard profile={fbProfile} />
                    </div>
                )}
            </div>

            <style>{`
                .map-content-grid {
                    display: grid;
                    grid-template-columns: minmax(0, 1fr) minmax(auto, 600px) minmax(0, 1fr);
                    gap: 2rem;
                    align-items: start;
                }
                .map-left-column {
                    grid-column: 1;
                }
                .map-center-column {
                    grid-column: 2;
                    width: 100%;
                }
                .map-right-column {
                    position: fixed;
                    right: 30px;
                    top: 2rem;
                    height: fit-content;
                    z-index: 10;
                }
                @media (max-width: 1050px) {
                    .map-content-grid {
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                    }
                    .map-left-column {
                        display: none;
                    }
                    .map-center-column {
                        max-width: 600px;
                        margin-bottom: 2rem;
                    }
                    .map-right-column {
                        position: static;
                        display: flex;
                        justify-content: center;
                        padding-top: 0;
                    }
                }
            `}</style>
        </div>
    );
}
