import { GameState } from '../state/gameState';
import { ProgressBar } from '../components/ProgressBar';

interface MapScreenProps {
    state: GameState;
    onSelectEra: (eraId: number) => void;
    onReset: () => void;
}

const TOTAL_ERAS = 8; // 7 Jogáveis + 1 Final IA

export function MapScreen({ state, onSelectEra, onReset }: MapScreenProps) {
    const eras = [
        { id: 1, name: 'T9 & SMS' },
        { id: 2, name: 'Cobrinha' },
        { id: 3, name: 'Internet 2G/3G' },
        { id: 4, name: 'App Store' },
        { id: 5, name: 'Orkut/Facebook' },
        { id: 6, name: 'Filtros Instagram' },
        { id: 7, name: 'Algoritmo TikTok' },
        { id: 8, name: 'IA & Fake News (Final)' },
    ];

    const overallProgress = ((state.maxEraUnlocked - 1) / TOTAL_ERAS) * 100;

    return (
        <div className="map-container">
            <div className="map-card-wrapper">
                <div className="card">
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

                    <div style={{ marginTop: '3rem', textAlign: 'center' }}>
                        <button
                            onClick={onReset}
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
                </div>
            </div>
        </div>
    );
}
