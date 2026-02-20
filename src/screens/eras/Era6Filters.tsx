import { useState } from 'react';
import { Card } from '../../components/Card';
import { GameState } from '../../state/gameState';

interface EraProps { state: GameState; onComplete: (decisoes?: Record<string, any>, upgrades?: any) => void; onExit: () => void; }

export function Era6Filters({ onComplete, onExit }: EraProps) {
    const [brilho, setBrilho] = useState(100);
    const [saturacao, setSaturacao] = useState(100);
    const [score, setScore] = useState<number | null>(null);

    const idealBright = 120;
    const idealSat = 150;

    const aplicarFiltro = () => {
        const error = Math.abs(idealBright - brilho) + Math.abs(idealSat - saturacao);
        const engajamentoBruto = Math.max(0, 1000 - error * 5);
        setScore(engajamentoBruto);
    };

    return (
        <div className="screen center-content">
            <button style={{ position: "absolute", top: "1rem", left: "1rem", zIndex: 10, padding: "0.5rem 1rem", fontSize: "0.85rem", opacity: 0.8 }} className="btn-outline" onClick={onExit}>Sair</button>
            <Card title="Era 6: Filtros Perfeitos (Instagram)">
                <p>A cultura da estética. Edite a imagem para engajar o máximo de pessoas.</p>

                <div style={{
                    width: '200px', height: '200px', margin: '1rem auto',
                    backgroundColor: '#ffb', borderRadius: '8px',
                    filter: `brightness(${brilho}%) saturate(${saturacao}%)`,
                    boxShadow: 'var(--shadow)',
                    position: 'relative', overflow: 'hidden'
                }}>
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(45deg, rgba(255,0,0,0.2), rgba(0,0,255,0.2))' }} />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%', maxWidth: '300px', margin: '0 auto 1.5rem auto', textAlign: 'left' }}>
                    <div>
                        <label>Brilho: {brilho}%</label>
                        <input type="range" min="50" max="250" value={brilho} onChange={e => setBrilho(Number(e.target.value))} style={{ width: '100%' }} />
                    </div>
                    <div>
                        <label>Saturação: {saturacao}%</label>
                        <input type="range" min="0" max="300" value={saturacao} onChange={e => setSaturacao(Number(e.target.value))} style={{ width: '100%' }} />
                    </div>
                </div>

                {score === null ? (
                    <button onClick={aplicarFiltro} className="btn-accent">Postar Foto</button>
                ) : (
                    <div>
                        <p style={{ color: 'var(--accent)', fontWeight: 'bold', marginBottom: '1rem' }}>Você conseguiu {score} corações!</p>
                        <button onClick={() => onComplete({}, { cameraBoost: 1 })}>Adquirir Upgrades e Avançar</button>
                    </div>
                )}
            </Card>
        </div>
    );
}
