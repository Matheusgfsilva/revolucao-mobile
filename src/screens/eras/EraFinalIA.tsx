import { useState } from 'react';
import { Card } from '../../components/Card';
import { GameState } from '../../state/gameState';

interface EraProps { state: GameState; onComplete: (decisoes?: Record<string, any>, upgrades?: any) => void; onExit: () => void; }

export function EraFinalIA({ onComplete, onExit }: EraProps) {
    const [decisoes, setDecisoes] = useState({ lucro: false, saude: false, banFake: false });

    const handleDecision = (field: keyof typeof decisoes, value: boolean) => {
        setDecisoes(prev => ({ ...prev, [field]: value }));
    };

    const finalizar = () => {
        onComplete(
            {
                priorizouLucro: decisoes.lucro,
                priorizouSaude: decisoes.saude,
                baniuFakeNews: decisoes.banFake
            }
        );
    };

    return (
        <div className="screen center-content">
            <button style={{ position: "absolute", top: "1rem", left: "1rem", zIndex: 10, padding: "0.5rem 1rem", fontSize: "0.85rem", opacity: 0.8 }} className="btn-outline" onClick={onExit}>Sair</button>
            <Card title="Fase Final: A Singularidade do Engajamento">
                <p>A Inteligência Artificial agora modera a realidade. Como você configurará os pesos do núcleo do Algoritmo Global?</p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', textAlign: 'left', margin: '2rem 0', maxWidth: '400px' }}>

                    <div style={{ padding: '1rem', border: '1px solid var(--border)', borderRadius: '8px' }}>
                        <p style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>Otimizar para Lucro Máximo?</p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button className={decisoes.lucro ? 'btn-danger' : 'btn-outline'} onClick={() => handleDecision('lucro', true)}>Sim (Extremo)</button>
                            <button className={!decisoes.lucro ? 'btn-accent' : 'btn-outline'} onClick={() => handleDecision('lucro', false)}>Não (Moderado)</button>
                        </div>
                    </div>

                    <div style={{ padding: '1rem', border: '1px solid var(--border)', borderRadius: '8px' }}>
                        <p style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>Aumentar Pesos para Bem-Estar e Saúde Mental?</p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button className={decisoes.saude ? 'btn-accent' : 'btn-outline'} onClick={() => handleDecision('saude', true)}>Sim (Seguro)</button>
                            <button className={!decisoes.saude ? 'btn-danger' : 'btn-outline'} onClick={() => handleDecision('saude', false)}>Não (Ignorar)</button>
                        </div>
                    </div>

                    <div style={{ padding: '1rem', border: '1px solid var(--border)', borderRadius: '8px' }}>
                        <p style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>Banir Proativamente Fake News?</p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button className={decisoes.banFake ? 'btn-primary' : 'btn-outline'} onClick={() => handleDecision('banFake', true)}>Moderação Estrita (+ Custo)</button>
                            <button className={!decisoes.banFake ? 'btn-warning' : 'btn-outline'} onClick={() => handleDecision('banFake', false)}>Liberdade Total (+ Falsidade)</button>
                        </div>
                    </div>

                </div>

                <button onClick={finalizar} className="btn-accent" style={{ width: '100%', padding: '1rem' }}>
                    Processar Algoritmo Final
                </button>
            </Card>
        </div>
    );
}
