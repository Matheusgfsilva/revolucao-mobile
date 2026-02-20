import { GameState } from '../state/gameState';
import { Card } from '../components/Card';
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
        { id: 4, name: 'Orkut/Facebook' },
        { id: 5, name: 'App Store' },
        { id: 6, name: 'Filtros Instagram' },
        { id: 7, name: 'Algoritmo TikTok' },
        { id: 8, name: 'IA & Fake News (Final)' },
    ];

    const overallProgress = ((state.maxEraUnlocked - 1) / TOTAL_ERAS) * 100;

    return (
        <div className="screen">
            <Card title="Evolução Mobile">
                <p>Progresso Global</p>
                <ProgressBar progress={overallProgress} />

                <div className="grid-buttons" style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column' }}>
                    {eras.map((era) => {
                        const unlocked = state.maxEraUnlocked >= era.id;
                        return (
                            <button
                                key={era.id}
                                disabled={!unlocked}
                                onClick={() => onSelectEra(era.id)}
                                className={unlocked ? (era.id === state.maxEraUnlocked ? 'btn-accent' : '') : 'btn-outline'}
                            >
                                Era {era.id === 1 ? '0' : era.id}: {era.name} {unlocked ? '' : '(Bloqueada)'}
                            </button>
                        );
                    })}
                </div>

                <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                    <button onClick={onReset} className="btn-danger btn-outline">
                        Resetar Progresso
                    </button>
                </div>
            </Card>
        </div>
    );
}
