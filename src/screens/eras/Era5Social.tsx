import { useState, useEffect, useRef } from 'react';
import { Card } from '../../components/Card';
import { GameState } from '../../state/gameState';
import { EraHistoricalIntro } from '../../components/EraHistoricalIntro';
import './Era5Social.css'; // We'll create this file next for animations

interface EraProps { state: GameState; onComplete: (decisoes?: Record<string, any>, upgrades?: any) => void; onExit: () => void; }

interface Particle {
    id: number;
    x: number;
    y: number;
    type: 'like' | 'heart' | 'comment';
    text?: string;
}

export function Era5Social({ onComplete, onExit }: EraProps) {
    const [started, setStarted] = useState(false);

    // Game State
    const [qualidade, setQualidade] = useState(3);
    const [tipo, setTipo] = useState('foto');
    const [energia, setEnergia] = useState(10);
    const [spamCount, setSpamCount] = useState(0);
    const [timeSinceLastPost, setTimeSinceLastPost] = useState(0);

    // Hype Meter (Timing) State
    const [hypePosition, setHypePosition] = useState(0);
    const requestRef = useRef<number>();
    const directionRef = useRef<number>(1);

    // Visual Feedback State
    const [particulas, setParticulas] = useState<Particle[]>([]);
    const [particulaId, setParticulaId] = useState(0);

    const [resultado, setResultado] = useState<{ eng: number, msg: string } | null>(null);
    const [totalScore, setTotalScore] = useState(0); // Objetivo: chegar a 1000 engajamento total

    // Hype Meter Animation Loop
    useEffect(() => {
        if (!started) return;

        let lastTime = performance.now();

        const animate = (currentTime: number) => {
            let deltaTime = (currentTime - lastTime) / 1000;
            if (deltaTime > 0.1) deltaTime = 0.1;
            lastTime = currentTime;

            const fpsScale = deltaTime * 60; // Base speed was 2 units per frame at roughly 60fps

            setHypePosition(prev => {
                let next = prev + (directionRef.current * 2 * fpsScale); // Velocidade
                if (next > 100) {
                    next = 100;
                    directionRef.current = -1;
                } else if (next < 0) {
                    next = 0;
                    directionRef.current = 1;
                }
                return next;
            });
            requestRef.current = requestAnimationFrame(animate);
        };
        requestRef.current = requestAnimationFrame(animate);

        return () => {
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
        };
    }, [started]);

    // Time decay & Energy regeneration
    useEffect(() => {
        if (!started) return;

        const timer = setInterval(() => {
            setTimeSinceLastPost(prev => prev + 1);
            setEnergia(prev => Math.min(prev + 1, 10)); // Regenera 1 energia por segundo
        }, 1000);
        return () => clearInterval(timer);
    }, [started]);

    const spawnParticles = (amount: number, types: ('like' | 'heart')[], msg?: string) => {
        const newParticles: Particle[] = [];
        for (let i = 0; i < amount; i++) {
            newParticles.push({
                id: particulaId + i,
                x: Math.random() * 80 + 10, // 10% to 90% width
                y: 80 + Math.random() * 20, // Start near bottom
                type: types[Math.floor(Math.random() * types.length)]
            });
        }

        if (msg) {
            newParticles.push({
                id: particulaId + amount,
                x: 50 + (Math.random() * 20 - 10),
                y: 60,
                type: 'comment',
                text: msg
            });
        }

        setParticulas(prev => [...prev, ...newParticles]);
        setParticulaId(prev => prev + amount + (msg ? 1 : 0));

        // Cleanup particles after animation (approx 2s)
        setTimeout(() => {
            setParticulas(prev => prev.filter(p => !newParticles.find(np => np.id === p.id)));
        }, 2000);
    };

    const calcular = () => {
        // Custo de Energia
        const custoEnergia = qualidade === 5 ? 8 : (qualidade === 4 ? 5 : (qualidade === 3 ? 2 : 0));

        if (energia < custoEnergia) {
            spawnParticles(0, [], "Sem energia pra isso!");
            return;
        }

        setEnergia(prev => prev - custoEnergia);

        // Hype Timing Multiplier
        // Zonas: Vermelha (0-20), Amarela (20-40), Verde (40-60), Amarela (60-80), Vermelha (80-100)
        let multTiming = 1;
        let timingGost = "";
        if (hypePosition >= 40 && hypePosition <= 60) {
            multTiming = 2.5; // Verde (Horário de Pico)
            timingGost = "NO ALVO!";
        } else if ((hypePosition >= 20 && hypePosition <= 40) || (hypePosition >= 60 && hypePosition <= 80)) {
            multTiming = 1.0; // Amarela
        } else {
            multTiming = 0.2; // Vermelha (Madrugada/Morto)
            timingGost = "Flopou de Madrugada...";
        }

        // Tipo Multiplier
        const tipos = { foto: 1.2, texto: 0.8, video: 1.5 };
        const multTipo = tipos[tipo as keyof typeof tipos];

        // Spam vs Qualidade
        let currentSpamCount = spamCount;
        let msgComentario = "";

        if (qualidade <= 2) {
            currentSpamCount += 1;
            setSpamCount(currentSpamCount);
            if (currentSpamCount > 3) {
                msgComentario = "Outra foto de bom dia? Unfollow.";
                multTiming *= 0.5; // Penalidade por spam
            } else {
                msgComentario = "Foto legalzinha.";
            }
        } else {
            setSpamCount(0); // Reset spam se postar algo bom
            if (qualidade === 5) msgComentario = "O QUE É ISSO PERFEITO DEMAIS!!! 😍";
            else msgComentario = "Muito bom!";
        }

        // Time Decay Penalty
        const decayMultiplier = Math.max(0.1, 1 - (timeSinceLastPost * 0.05)); // 5% a menos por segundo sem postar

        // Final Calculation
        let eng = Math.floor((qualidade * 15 * multTiming * multTipo * decayMultiplier * (Math.random() * 0.5 + 0.8)));
        eng = Math.max(eng, 1); // Mínimo de 1

        setTotalScore(prev => prev + eng);
        setTimeSinceLastPost(0); // Reseta o tempo

        // Visual Feedback
        if (timingGost) msgComentario = `${timingGost} ${msgComentario}`;
        spawnParticles(Math.min(eng / 2, 30), ['like', 'heart'], msgComentario);

        if (totalScore + eng >= 1000) {
            setResultado({
                eng: totalScore + eng,
                msg: `INFLÚENCIADOR(A) NATO(A)! Você conquistou ${totalScore + eng} engajamentos!`
            });
        }
    };

    const concluir = () => {
        onComplete({ tipoPostSocial: tipo, engajamentoFinal: totalScore });
    };

    if (!started) {
        return (
            <EraHistoricalIntro
                years="2004–2012"
                title="Redes Sociais: Orkut e Facebook"
                description={
                    <>
                        <p>Com a popularização da internet banda larga e dos primeiros smartphones, as redes sociais começaram a transformar a forma como as pessoas se conectavam online. Criar um perfil, adicionar amigos e compartilhar momentos virou parte do dia a dia.</p>
                        <ul style={{ listStyleType: 'disc' }}>
                            <li>Perfis personalizados com foto, idade, interesses e depoimentos.</li>
                            <li>Comunidades no Orkut sobre qualquer assunto imaginável.</li>
                            <li>"Cutucar", mural e pokes no Facebook.</li>
                            <li>Álbum de fotos digitais substituindo os álbuns físicos.</li>
                            <li>A construção da identidade online começava a ganhar força.</li>
                        </ul>
                        <p>O Orkut dominou especialmente no Brasil, criando uma geração inteira conectada por comunidades e scraps. Pouco depois, o Facebook cresceu globalmente com um visual mais limpo e foco no feed de notícias, consolidando o modelo de rede social que influenciaria todas as plataformas futuras.</p>
                    </>
                }
                images={[
                    {
                        src: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Orkut_screenshot.png",
                        caption: "Perfil clássico do Orkut com comunidades e depoimentos.",
                    },
                    {
                        src: "https://upload.wikimedia.org/wikipedia/commons/5/5c/Facebook_profile_2005.png",
                        caption: "Primeiros perfis do Facebook com mural e informações pessoais.",
                    }
                ]}
                onStart={() => setStarted(true)}
                onExit={onExit}
            />
        );
    }

    return (
        <div className="screen center-content" style={{ position: 'relative', overflow: 'hidden' }}>
            {/* Particles Layer */}
            {particulas.map(p => (
                <div key={p.id} className={`particle ${p.type}`} style={{ left: `${p.x}%`, top: `${p.y}%` }}>
                    {p.type === 'like' && '👍'}
                    {p.type === 'heart' && '❤️'}
                    {p.type === 'comment' && <div className="comment-bubble">{p.text}</div>}
                </div>
            ))}

            <button style={{ position: "absolute", top: "1rem", left: "1rem", zIndex: 10, padding: "0.5rem 1rem", fontSize: "0.85rem", opacity: 0.8 }} className="btn-outline" onClick={onExit}>Sair</button>
            <Card title="Era 5: A Chegada do Feed (Orkut/Facebook)">
                {!resultado ? (
                    <>
                        <p style={{ textAlign: 'center', marginBottom: '0.5rem' }}>Domine o Algoritmo! Chegue a <strong>1000</strong> de alcance.</p>

                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', backgroundColor: '#1e293b', padding: '0.5rem', borderRadius: '8px' }}>
                            <div><strong>Engajamento Total:</strong> <span style={{ color: 'var(--accent)' }}>{totalScore}</span></div>
                            <div><strong>Energia:</strong> <span style={{ color: energia < 3 ? 'red' : '#10b981' }}>{energia}/10 ⚡</span></div>
                            <div style={{ color: timeSinceLastPost > 10 ? 'red' : 'inherit' }}><strong>Esquecimento:</strong> {timeSinceLastPost}s</div>
                        </div>

                        <div style={{ textAlign: 'left', marginBottom: '1.5rem', marginTop: '1rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Timing do Post (Hype Meter)</label>
                            <div className="hype-meter-container">
                                <div className="hype-zone red" style={{ left: '0%', width: '20%' }}>Madr.</div>
                                <div className="hype-zone yellow" style={{ left: '20%', width: '20%' }}></div>
                                <div className="hype-zone green" style={{ left: '40%', width: '20%' }}>PICO</div>
                                <div className="hype-zone yellow" style={{ left: '60%', width: '20%' }}></div>
                                <div className="hype-zone red" style={{ left: '80%', width: '20%' }}></div>
                                <div className="hype-cursor" style={{ left: `${hypePosition}%` }}></div>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', textAlign: 'left', marginBottom: '1.5rem' }}>
                            <div>
                                <label>Qualidade (Custo ⚡)</label>
                                <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: '0.5rem' }}>
                                    Q5: 8⚡ | Q3: 2⚡ | Q1: 0⚡
                                </div>
                                <input type="range" min="1" max="5" value={qualidade} onChange={e => setQualidade(Number(e.target.value))} style={{ width: '100%' }} />
                                <div style={{ textAlign: 'center', fontWeight: 'bold' }}>Q{qualidade}</div>
                            </div>

                            <div>
                                <label>Tipo de Mídia</label>
                                <select value={tipo} onChange={e => setTipo(e.target.value)} style={{ width: '100%', padding: '0.5rem', marginTop: '1.5rem' }}>
                                    <option value="texto">Texto Longo</option>
                                    <option value="foto">Foto de Viagem</option>
                                    <option value="video">Vídeo Engraçado</option>
                                </select>
                            </div>
                        </div>

                        <button onClick={calcular} className="btn-accent" style={{ width: '100%', padding: '1rem', fontSize: '1.2rem' }}>
                            {qualidade === 5 ? '🔥 POSTAR OBRA DE ARTE 🔥' : 'Postar'}
                        </button>
                    </>
                ) : (
                    <div style={{ textAlign: 'center' }}>
                        <h2 style={{ color: 'var(--accent)', marginBottom: '1rem', fontSize: '2rem' }}>SUCESSO! 🚀</h2>
                        <p style={{ fontWeight: 'bold', marginBottom: '1rem', fontSize: '1.2rem' }}>{resultado.msg}</p>
                        <button onClick={concluir} className="btn-accent" style={{ padding: '1rem 2rem' }}>Avançar de Era</button>
                    </div>
                )}
            </Card>
        </div>
    );
}
