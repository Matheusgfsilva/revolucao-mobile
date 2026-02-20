import { useState, useEffect, useRef } from 'react';
import { Card } from '../../components/Card';
import { GameState } from '../../state/gameState';
import { EraHistoricalIntro } from '../../components/EraHistoricalIntro';

interface EraProps { state: GameState; onComplete: (decisoes?: Record<string, any>, upgrades?: any) => void; onExit: () => void; }

export function Era5Social({ onComplete, onExit }: EraProps) {
    const [started, setStarted] = useState(false);

    const [energia, setEnergia] = useState(100);
    const [moedas, setMoedas] = useState(100);
    const [followers, setFollowers] = useState(0);

    const [qualidade, setQualidade] = useState(3);

    const [cursorPos, setCursorPos] = useState(0);
    const cursorDir = useRef(1); // 1 = right, -1 = left
    const cursorPosRef = useRef(0);

    const [tempoSemPostar, setTempoSemPostar] = useState(0);
    const [spamCount, setSpamCount] = useState(0);

    const [particles, setParticles] = useState<{ id: number, type: string, x: number }[]>([]);
    const [comments, setComments] = useState<{ id: number, text: string, x: number, y: number }[]>([]);
    const particleIdCounter = useRef(0);

    const META = 5000;

    // Hype cursor animation
    useEffect(() => {
        if (!started || followers >= META) return;
        const interval = setInterval(() => {
            let nextPos = cursorPosRef.current + (cursorDir.current * 3); // speed
            if (nextPos >= 100) {
                nextPos = 100;
                cursorDir.current = -1;
            } else if (nextPos <= 0) {
                nextPos = 0;
                cursorDir.current = 1;
            }
            cursorPosRef.current = nextPos;
            setCursorPos(nextPos);
        }, 30);
        return () => clearInterval(interval);
    }, [started, followers]);

    // Energy recovery and idleness penalty
    useEffect(() => {
        if (!started || followers >= META) return;
        const interval = setInterval(() => {
            setEnergia(e => Math.min(100, e + 5));
            setTempoSemPostar(t => {
                const newT = t + 1;
                if (newT > 10) {
                    setFollowers(f => Math.max(0, f - 15)); // perde seguidores por inatividade!
                }
                return newT;
            });
            setSpamCount(s => Math.max(0, s - 1));
        }, 1000);
        return () => clearInterval(interval);
    }, [started, followers]);

    const addParticles = (num: number, isLike: boolean) => {
        const newParticles: any[] = [];
        for (let i = 0; i < num; i++) {
            newParticles.push({
                id: particleIdCounter.current++,
                type: isLike ? '❤️' : '👎',
                x: 10 + Math.random() * 80
            });
        }
        setParticles(prev => [...prev, ...newParticles].slice(-50)); // max 50
    };

    const addComment = (text: string) => {
        const isLeft = Math.random() > 0.5;
        const x = isLeft ? 10 + Math.random() * 20 : 60 + Math.random() * 20;
        setComments(prev => [...prev, {
            id: particleIdCounter.current++,
            text,
            x,
            y: Math.random() * 20
        }].slice(-10)); // max 10
    };

    const handlePost = () => {
        if (followers >= META) return;

        let energyCost = 0;
        let baseFollowers = 0;
        if (qualidade === 1) { energyCost = 0; baseFollowers = 20; }
        if (qualidade === 2) { energyCost = 10; baseFollowers = 50; }
        if (qualidade === 3) { energyCost = 30; baseFollowers = 150; }
        if (qualidade === 4) { energyCost = 60; baseFollowers = 350; }
        if (qualidade === 5) { energyCost = 100; baseFollowers = 800; }

        if (energia < energyCost) {
            return; // Botão estará desabilitado visualmente, mas previne clique duplo
        }

        setEnergia(e => e - energyCost);
        setTempoSemPostar(0);

        let spamMult = 1;
        if (qualidade <= 2) {
            setSpamCount(s => s + 3); // Aumenta o contador de spam
            if (spamCount > 4) { // unfollow por spam
                spamMult = -1; // lose followers!
                addComment("Spam! Deixando de seguir...");
                addParticles(10, false);
            }
        }

        // Check Hype Cursor
        const pos = cursorPosRef.current;
        let hypeMult = 1.0;
        let zone = 'normal';
        // 0-30: Madrugada (Red), 30-70: Tarde (Yellow), 70-90: Pico (Green), 90-100: Fim de festa (Yellow)
        if (pos < 30) { hypeMult = 0.1; zone = 'morto'; } // Madrugada
        else if (pos > 70 && pos < 90) { hypeMult = 2.5; zone = 'pico'; } // Pico
        else { hypeMult = 1.0; zone = 'normal'; }

        if (zone === 'morto') {
            const confirmBoost = window.confirm("O post nasceu MORTO (Madrugada)! Gastar 50 moedas para impulsionar?");
            if (confirmBoost && moedas >= 50) {
                setMoedas(m => m - 50);
                hypeMult = 1.0;
                zone = 'normal';
                addComment("Post impulsionado $$");
            } else {
                addComment("Postou de madrugada pra quem ver?");
            }
        }

        if (spamMult < 0) {
            setFollowers(f => Math.max(0, f - baseFollowers));
            return;
        }

        const gained = Math.floor(baseFollowers * hypeMult);
        setFollowers(f => f + gained);

        // Coins reward
        if (zone === 'pico') setMoedas(m => m + Math.floor(gained / 10));
        else setMoedas(m => m + Math.floor(gained / 20));

        // Visual Feedback (Cascata de Likes e Comentários Dinâmicos)
        if (zone === 'pico') {
            addParticles(20, true);
            addComment("Primeiro a comentar!");
            addComment("Viralizou!!");
        } else if (zone === 'morto') {
            addParticles(2, true);
            addComment("O silêncio é ensurdecedor...");
        } else {
            addParticles(5 + qualidade * 2, true);
            if (qualidade === 1) addComment("Foto de Bom Dia! ☕");
            else if (qualidade === 5) addComment("Inveja branca!");
            else addComment("Arrasou muito.");
        }
    };

    if (!started) {
        return (
            <EraHistoricalIntro
                title="Era 4: A Chegada do Feed"
                years="2006–2012"
                description={
                    <>
                        <p>Bem-vindo à era das redes sociais onde o <strong>Algoritmo</strong> determina quem você é.</p>
                        <ul style={{ listStyleType: 'disc' }}>
                            <li><strong>Mecânica de Timing:</strong> Acerte a barra verde para viralizar! Posts na madrugada morrem, a não ser que você pague para impulsionar.</li>
                            <li><strong>Qualidade x Quantidade:</strong> Um post 5 estrelas gasta toda a energia. Posts nota 1 mantêm o feed, mas cuidado: excesso gera UNFALLOW por spam!</li>
                            <li><strong>Ficar sem postar</strong> faz o algoritmo te esquecer (penalidade contínua).</li>
                        </ul>
                    </>
                }
                images={[
                    { src: 'https://placehold.co/300x200/1e293b/f8fafc?text=Orkut', caption: 'Comunidades e Scraps' },
                    { src: 'https://placehold.co/300x200/1e293b/f8fafc?text=Facebook', caption: 'O algoritmo em ação' }
                ]}
                onStart={() => setStarted(true)}
                onExit={onExit}
            />
        );
    }

    return (
        <div className="screen center-content" style={{ position: 'relative', overflow: 'hidden' }}>
            <style>{`
                .like-particle {
                    position: absolute;
                    bottom: 20%;
                    font-size: 2rem;
                    animation: floatUp 2s ease-out forwards;
                    pointer-events: none;
                    z-index: 100;
                }
                @keyframes floatUp {
                    0% { transform: translateY(0) scale(1.5); opacity: 1; }
                    100% { transform: translateY(-300px) scale(0.5); opacity: 0; }
                }
                .comment-bubble {
                    position: absolute;
                    bottom: 30%;
                    background: white;
                    color: black;
                    padding: 8px 14px;
                    border-radius: 12px;
                    font-size: 0.9rem;
                    font-weight: bold;
                    animation: slideUpFade 3s ease-out forwards;
                    pointer-events: none;
                    white-space: nowrap;
                    box-shadow: 0 4px 10px rgba(0,0,0,0.3);
                    z-index: 100;
                }
                @keyframes slideUpFade {
                    0% { transform: translateY(0); opacity: 0; }
                    10% { transform: translateY(-30px); opacity: 1; }
                    80% { transform: translateY(-100px); opacity: 1; }
                    100% { transform: translateY(-150px); opacity: 0; }
                }
                .hype-bar {
                    width: 100%;
                    height: 24px;
                    background: linear-gradient(to right, 
                        #ef4444 0%, #ef4444 30%, 
                        #eab308 30%, #eab308 70%, 
                        #22c55e 70%, #22c55e 90%, 
                        #eab308 90%, #eab308 100%);
                    position: relative;
                    border-radius: 12px;
                    overflow: hidden;
                    box-shadow: inset 0 2px 5px rgba(0,0,0,0.2);
                    margin-bottom: 5px;
                }
                .hype-cursor {
                    position: absolute;
                    top: 0;
                    bottom: 0;
                    width: 6px;
                    background: white;
                    box-shadow: 0 0 10px rgba(255,255,255,0.8);
                    border-radius: 3px;
                }
                @keyframes pulseWarning {
                    0% { opacity: 1; }
                    50% { opacity: 0.5; }
                    100% { opacity: 1; }
                }
            `}</style>

            {particles.map(p => (
                <div key={p.id} className="like-particle" style={{ left: \`\${p.x}%\` }}>{p.type}</div>
    ))
}
{
    comments.map(c => (
        <div key={c.id} className="comment-bubble" style={{ left: \`\${c.x}%\`, bottom: \`\${20 + c.y}%\` }}>{c.text}</div>
            ))}

            <button style={{ position: "absolute", top: "1rem", left: "1rem", zIndex: 10, padding: "0.5rem 1rem", fontSize: "0.85rem", opacity: 0.8 }} className="btn-outline" onClick={onExit}>Sair</button>
            <Card title="Era 4: A Chegada do Feed (Orkut/Facebook)">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
                    <div>👥 Seguidores: <strong style={{color: 'var(--accent)'}}>{followers} / {META}</strong></div>
                    <div>🪙 Moedas: <strong>{moedas}</strong></div>
                </div>

                <div style={{ marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '4px' }}>
                        <span>⚡ Energia Criativa</span>
                        <span>{Math.floor(energia)}%</span>
                    </div>
                    <div style={{ width: '100%', height: '10px', background: 'var(--bg)', borderRadius: '5px', overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: \`\${energia}%\`, background: energia > 20 ? 'var(--accent)' : 'red', transition: 'width 0.2s' }} />
                    </div>
                </div>

                {tempoSemPostar > 10 && (
                    <p style={{ color: 'red', fontSize: '0.8rem', fontWeight: 'bold', animation: 'pulseWarning 1s infinite' }}>
                        ⚠️ O algoritmo está te esquecendo! Perdendo seguidores...
                    </p>
                )}
                {spamCount > 4 && (
                    <p style={{ color: 'orange', fontSize: '0.8rem', fontWeight: 'bold', animation: 'pulseWarning 1s infinite' }}>
                        ⚠️ Muito spam recente! Risco de Unfollow!
                    </p>
                )}

                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem', textAlign: 'left', marginBottom: '1.5rem', marginTop: '1rem' }}>
                    <div>
                        <label>Qualidade do Post (1=Spam, 5=Obra-prima): {qualidade}</label>
                        <input type="range" min="1" max="5" value={qualidade} onChange={e => setQualidade(Number(e.target.value))} style={{ width: '100%' }} />
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Custo de Energia: {qualidade === 1 ? 0 : qualidade === 2 ? 10 : qualidade === 3 ? 30 : qualidade === 4 ? 60 : 100}</span>
                    </div>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', textAlign: 'left', marginBottom: '0.5rem' }}>Horário de Pico (Acerte o Verde!)</label>
                    <div className="hype-bar">
                        <div className="hype-cursor" style={{ left: \`\${cursorPos}%\` }} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        <span>Madrugada</span>
                        <span>Normal</span>
                        <span>PICO!</span>
                        <span>Normal</span>
                    </div>
                </div>

                {followers >= META ? (
                    <div style={{ zIndex: 10 }}>
                        <p style={{ color: 'var(--accent)', fontWeight: 'bold', marginBottom: '1rem', fontSize: '1.2rem' }}>Você dominou as redes sociais!</p>
                        <button onClick={() => onComplete({ engajamento: followers })} className="btn-accent" style={{ padding: '1rem 2rem', fontSize: '1.2rem', cursor: 'pointer' }}>Avançar Era</button>
                    </div>
                ) : (
                    <button onClick={handlePost} className="btn-accent" style={{ padding: '0.75rem 2rem', fontSize: '1.1rem', cursor: 'pointer', zIndex: 10, position: 'relative' }} disabled={energia < (qualidade === 1 ? 0 : qualidade === 2 ? 10 : qualidade === 3 ? 30 : qualidade === 4 ? 60 : 100)}>
                        Publicar no Feed
                    </button>
                )}
            </Card>
        </div>
    );
}
