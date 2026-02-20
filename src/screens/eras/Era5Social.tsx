import { useState } from 'react';
import { Card } from '../../components/Card';
import { GameState } from '../../state/gameState';

interface EraProps { state: GameState; onComplete: (decisoes?: Record<string, any>, upgrades?: any) => void; onExit: () => void; }

export function Era5Social({ onComplete, onExit }: EraProps) {
    const [qualidade, setQualidade] = useState(3);
    const [horario, setHorario] = useState('tarde');
    const [tipo, setTipo] = useState('foto');
    const [resultado, setResultado] = useState<{ eng: number, msg: string } | null>(null);

    const horarios = { manha: 1.2, tarde: 1.0, noite: 1.5 };
    const tipos = { foto: 1.2, texto: 0.8, video: 1.5 };

    const calcular = () => {
        const saturacao = Math.random() * 20; // Variável incontrolável do feed
        const multHorario = horarios[horario as keyof typeof horarios];
        const multTipo = tipos[tipo as keyof typeof tipos];

        let eng = Math.floor((qualidade * 10 * multHorario * multTipo * (Math.random() * 0.5 + 0.8)) - saturacao);
        eng = Math.max(eng, 5); // Mínimo de 5

        setResultado({
            eng,
            msg: `O algoritmo entregou seu post! ${eng} curtidas.`
        });
    };

    const concluir = () => {
        if (resultado) {
            onComplete({ tipoPostSocial: tipo });
        }
    };

    return (
        <div className="screen center-content">
            <button style={{ position: "absolute", top: "1rem", left: "1rem", zIndex: 10, padding: "0.5rem 1rem", fontSize: "0.85rem", opacity: 0.8 }} className="btn-outline" onClick={onExit}>Sair</button>
            <Card title="Era 4: A Chegada do Feed (Orkut/Facebook)">
                <p>Aprenda a agradar o primeiro algoritmo. Escolha o tipo de conteúdo:</p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', textAlign: 'left', marginBottom: '1.5rem', marginTop: '1rem' }}>
                    <div>
                        <label>Qualidade do Post (1-5): {qualidade}</label>
                        <input type="range" min="1" max="5" value={qualidade} onChange={e => setQualidade(Number(e.target.value))} style={{ width: '100%' }} />
                    </div>
                    <div>
                        <label>Horário</label>
                        <select value={horario} onChange={e => setHorario(e.target.value)} style={{ width: '100%', padding: '0.5rem' }}>
                            <option value="manha">Manhã</option>
                            <option value="tarde">Tarde</option>
                            <option value="noite">Noite</option>
                        </select>
                    </div>
                    <div style={{ gridColumn: '1 / -1' }}>
                        <label>Tipo de Mídia</label>
                        <select value={tipo} onChange={e => setTipo(e.target.value)} style={{ width: '100%', padding: '0.5rem' }}>
                            <option value="texto">Texto Longo</option>
                            <option value="foto">Foto de Viagem</option>
                            <option value="video">Vídeo Engraçado</option>
                        </select>
                    </div>
                </div>

                {!resultado ? (
                    <button onClick={calcular} className="btn-accent">Postar</button>
                ) : (
                    <div>
                        <p style={{ color: 'var(--accent)', fontWeight: 'bold', marginBottom: '1rem' }}>{resultado.msg}</p>
                        <button onClick={concluir}>Continuar</button>
                    </div>
                )}
            </Card>
        </div>
    );
}
