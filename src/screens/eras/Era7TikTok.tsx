import { useState } from 'react';
import { Card } from '../../components/Card';
import { GameState } from '../../state/gameState';

interface EraProps { state: GameState; onComplete: (decisoes?: Record<string, any>, upgrades?: any) => void; onExit: () => void; }

export function Era7TikTok({ state, onComplete, onExit }: EraProps) {
    const [trend, setTrend] = useState('danca');
    const [resultado, setResultado] = useState<{ eng: number, views: string, isViral: boolean } | null>(null);

    const tentarViralizar = () => {
        const boost = (state.upgrades.algoritmoBoost || 0) + (state.upgrades.cameraBoost || 0) * 0.1;
        const baseChance = 0.2; // 20% de chance base
        const chanceFinal = baseChance + boost;

        const roll = Math.random();
        const viralizou = roll < chanceFinal;

        const multiplier = viralizou ? (Math.random() * 50 + 10) : (Math.random() * 2 + 0.5);
        const eng = Math.floor(1000 * multiplier);

        let viewsStr = '';
        if (eng > 1000000) viewsStr = (eng / 1000000).toFixed(1) + 'M';
        else if (eng > 1000) viewsStr = (eng / 1000).toFixed(1) + 'K';
        else viewsStr = eng.toString();

        setResultado({ eng, views: viewsStr, isViral: viralizou });
    };

    return (
        <div className="screen center-content">
            <button style={{ position: "absolute", top: "1rem", left: "1rem", zIndex: 10, padding: "0.5rem 1rem", fontSize: "0.85rem", opacity: 0.8 }} className="btn-outline" onClick={onExit}>Sair</button>
            <Card title="Era 7: A Caixa de Skinner (Algoritmo Curto)">
                <p>Produção infinita de vídeos curtos. Escolha a trend para tentar surfar no algoritmo.</p>

                <div style={{ marginBottom: '1.5rem', marginTop: '1rem' }}>
                    <select value={trend} onChange={e => setTrend(e.target.value)} style={{ padding: '0.5rem', fontSize: '1rem', width: '250px' }}>
                        <option value="danca">Dancinha do Momento</option>
                        <option value="react">React Polêmico</option>
                        <option value="tutorial">Tutorial Rápido</option>
                    </select>
                </div>

                {!resultado ? (
                    <button onClick={tentarViralizar} className="btn-accent" style={{ padding: '1rem 2rem', fontSize: '1.2rem' }}>
                        Gravar & Postar
                    </button>
                ) : (
                    <div>
                        <div style={{ marginBottom: '1rem', padding: '1rem', backgroundColor: resultado.isViral ? 'rgba(16, 185, 129, 0.2)' : 'rgba(51, 65, 85, 0.5)', borderRadius: '8px' }}>
                            <h3 style={{ color: resultado.isViral ? 'var(--accent)' : 'inherit' }}>
                                {resultado.isViral ? 'VIRALIZOU! 🚀' : 'Flopou... 📉'}
                            </h3>
                            <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{resultado.views} views</p>
                        </div>
                        <button onClick={() => onComplete({ trendFavorita: trend }, { algoritmoBoost: 0.2 })} className="btn-outline">
                            Avançar
                        </button>
                    </div>
                )}
            </Card>
        </div>
    );
}
