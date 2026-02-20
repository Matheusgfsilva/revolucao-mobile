import { Card } from '../components/Card';

interface HomeScreenProps {
    onNewGame: () => void;
    onContinue: () => void;
    hasSave: boolean;
}

export function HomeScreen({ onNewGame, onContinue, hasSave }: HomeScreenProps) {
    return (
        <div className="screen center-content">
            <Card title="Mobile Evolution">
                <p>Da Cobrinha ao Algoritmo: A história do engajamento.</p>
                <div className="grid-buttons" style={{ marginTop: '2rem' }}>
                    <button onClick={onNewGame} className="btn-accent">
                        Novo Jogo
                    </button>
                    {hasSave && (
                        <button onClick={onContinue}>
                            Continuar
                        </button>
                    )}
                </div>
            </Card>
        </div>
    );
}
