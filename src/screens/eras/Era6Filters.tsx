import { useState, useEffect } from 'react';
import { Card } from '../../components/Card';
import { GameState } from '../../state/gameState';
import { EraHistoricalIntro } from '../../components/EraHistoricalIntro';
import { useTimer } from '../../hooks/useTimer';

interface EraProps { state: GameState; onComplete: (decisoes?: Record<string, any>, upgrades?: any) => void; onExit: () => void; }

const FOTOS = [
    { id: 1, title: 'Família', url: 'https://media.istockphoto.com/id/1094440264/pt/foto/three-generation-hispanic-family-standing-in-the-park-smiling-to-camera-selective-focus.jpg?s=612x612&w=0&k=20&c=IEdG0gZtqNtUK38h-OWVvtVOoCFmzWkJ3KQgXZvIlqM=' },
    { id: 2, title: 'Praia', url: 'https://png.pngtree.com/thumb_back/fh260/background/20220601/pngtree-person-relaxing-on-a-beach-chair-while-working-on-a-laptop-at-the-seaside-photo-image_18333836.jpg' },
    { id: 3, title: 'Festa', url: 'https://img.freepik.com/fotos-gratis/jovem-adulto-a-divertir-se-numa-festa-branca_23-2149575174.jpg?semt=ais_related_payload_trends&w=740&q=80' },
    { id: 4, title: 'Namorados', url: 'https://img.freepik.com/fotos-premium/amor-feliz-e-casal-inter-racial-no-parque-para-encontro-com-celebracao-de-verao-de-diversidade-e-dia-dos-namorados-homem-negro-de-corrida-com-parceiro-ou-pessoas-juntas-no-jardim-animado-para-aniversario-na-natureza_590464-127736.jpg?semt=ais_hybrid&w=740&q=80' },
    { id: 5, title: 'Paisagem', url: 'https://st2.depositphotos.com/1017908/10827/i/450/depositphotos_108270730-stock-photo-imaging-of-beautiful-landscape-with.jpg' },
    { id: 6, title: 'Bom dia', url: 'https://i.pinimg.com/736x/78/71/62/787162bcb96c3657e09593ad7523ba43.jpg' },
    { id: 7, title: 'Cachorrinho', url: 'https://midias.agazeta.com.br/2025/04/28/edicasealem-dos-fatores-externos-a-genetica-tambem-influencia-a-saude-dos-cachorros-imagem-otsphoto--shutterstock--09ss2zsn.jpg' }
];

export function Era6Filters({ onComplete, onExit }: EraProps) {
    const [started, setStarted] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isGameOver, setIsGameOver] = useState(false);
    const [totalScore, setTotalScore] = useState(0);

    // Current Photo Settings
    const [brightness, setBrightness] = useState(1);
    const [contrast, setContrast] = useState(1);
    const [saturate, setSaturate] = useState(1);

    // Ideal Settings (Hidden from the player)
    const [idealBrightness, setIdealBrightness] = useState(1);
    const [idealContrast, setIdealContrast] = useState(1);
    const [idealSaturate, setIdealSaturate] = useState(1);

    // Score visualization for current round
    const [roundScore, setRoundScore] = useState<number | null>(null);

    const { progress, isTimeUp, startTimer, stopTimer, resetTimer } = useTimer(15);
    const [imagesLoaded, setImagesLoaded] = useState(0);

    useEffect(() => {
        if (started && imagesLoaded >= 2 && roundScore === null && !isTimeUp) {
            startTimer();
        }
    }, [started, imagesLoaded, roundScore, isTimeUp, startTimer]);

    // Auto-confirm when time is up
    useEffect(() => {
        if (started && isTimeUp && roundScore === null) {
            stopTimer();
            confirmarFiltro();
        }
    }, [isTimeUp, roundScore, started, stopTimer]);

    const handleImageLoad = () => {
        setImagesLoaded(prev => prev + 1);
    };

    const setupRandomDefects = () => {
        // Exemplo: O slider vai de 0 a 2.
        // O valor ideal no slider será um número aleatório entre 0.8 e 1.2
        const iBright = 0.8 + Math.random() * 0.4;
        const iContr = 0.8 + Math.random() * 0.4;
        const iSat = 0.8 + Math.random() * 0.5;

        setIdealBrightness(iBright);
        setIdealContrast(iContr);
        setIdealSaturate(iSat);

        // O valor INICIAL dos sliders (onde o minigame começa todo distorcido)
        // Precisamos jogar os sliders para bem longe do ideal.
        setBrightness(iBright > 1 ? iBright - 0.6 : iBright + 0.6);
        setContrast(iContr > 1 ? iContr - 0.6 : iContr + 0.6);
        setSaturate(iSat > 1 ? iSat - 0.7 : iSat + 0.7);

        setRoundScore(null);
    };

    const startGame = () => {
        setStarted(true);
        setCurrentIndex(0);
        setTotalScore(0);
        setIsGameOver(false);
        setImagesLoaded(0);
        resetTimer();
        setupRandomDefects();
    };

    const nextPhotoMenu = () => {
        if (currentIndex < FOTOS.length - 1) {
            setCurrentIndex(prev => prev + 1);
            setImagesLoaded(0);
            resetTimer();
            setupRandomDefects();
        } else {
            setIsGameOver(true);
        }
    };

    const confirmarFiltro = () => {
        // Cálculo do erro absoluto para cada slider
        const errB = Math.abs(idealBrightness - brightness);
        const errC = Math.abs(idealContrast - contrast);
        const errS = Math.abs(idealSaturate - saturate);

        // MAX_DIFF estipulado em 45% (0.45 na nossa escala de 0.0 a 2.0)
        const MAX_DIFF = 0.45;

        // Normalização clampada (0 a 1)
        const nB = Math.min(errB / MAX_DIFF, 1.0);
        const nC = Math.min(errC / MAX_DIFF, 1.0);
        const nS = Math.min(errS / MAX_DIFF, 1.0);

        // Combinação dos erros via RMS (Root Mean Square)
        const error = Math.sqrt((nB * nB + nC * nC + nS * nS) / 3);

        // Curva de pontuação punitiva intermediária (Expoente 2.1)
        let calculatedScore = Math.round(100 * Math.pow(1 - error, 2.1));

        if (calculatedScore < 0) calculatedScore = 0;
        if (calculatedScore > 100) calculatedScore = 100;

        setRoundScore(calculatedScore);
        setTotalScore(prev => prev + calculatedScore);
    };

    if (!started) {
        return (
            <EraHistoricalIntro
                title="Estética Mobile: Instagram e a Cultura dos Filtros"
                years="2010–2016"
                description={
                    <>
                        <p>Com os smartphones já populares e as câmeras melhorando rapidamente, o Instagram transformou fotos comuns em “conteúdo”. A estética virou linguagem: editar, filtrar e enquadrar bem passou a ser parte do jeito de se comunicar online.</p>
                        <ul style={{ listStyleType: 'disc', marginTop: '1rem', paddingLeft: '1.5rem' }}>
                            <li>Filtros e ajustes rápidos (luz, contraste e saturação) viraram padrão.</li>
                            <li>Feed em formato de vitrine: aparência consistente e “bonita” importava.</li>
                            <li>Stories e vídeos curtos começaram a ganhar espaço no comportamento digital.</li>
                            <li>“Postável” virou um conceito: escolher o melhor momento e a melhor foto.</li>
                            <li>Influenciadores e marcas passaram a crescer dentro da plataforma.</li>
                        </ul>
                        <p>Essa fase consolidou a ideia de que redes sociais não eram só conversa — eram também imagem, estilo e identidade. O Instagram ajudou a criar uma cultura visual forte, onde editar e apresentar a vida de forma “perfeita” virou rotina e influenciou o design e a dinâmica de praticamente todas as redes que vieram depois.</p>
                    </>
                }
                images={[
                    {
                        src: "https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png",
                        caption: "Instagram populariza o compartilhamento de fotos no celular.",
                    },
                    {
                        src: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Instagram_screenshot.png",
                        caption: "Feed e filtros: a estética vira linguagem nas redes sociais.",
                    }
                ]}
                onStart={startGame}
                onExit={onExit}
            />
        );
    }

    if (isGameOver) {
        const venceu = totalScore >= 300;
        return (
            <div className="screen center-content">
                <Card title="Resultado: A Estética Perfeita?">
                    <div style={{ textAlign: 'center', margin: '2rem 0' }}>
                        <h2 style={{ fontSize: '3rem', color: venceu ? '#10b981' : '#ef4444', marginBottom: '0.5rem' }}>
                            {totalScore} / 700
                        </h2>
                        <p style={{ fontSize: '1.2rem', color: '#94a3b8' }}>Você precisava de 300 pontos.</p>

                        <div style={{ marginTop: '2rem', padding: '1.5rem', backgroundColor: '#1e293b', borderRadius: '8px' }}>
                            {venceu ? (
                                <p style={{ fontSize: '1.2rem', color: 'white' }}>Você é um mestre da fotografia mobile! Todos estão dando like na sua galeria perfeita.</p>
                            ) : (
                                <p style={{ fontSize: '1.2rem', color: 'white' }}>Seu feed ficou uma bagunça cheia de filtros exagerados e cabeças cortadas... Os seguidores estão fugindo!</p>
                            )}
                        </div>
                    </div>

                    {venceu ? (
                        <button onClick={() => onComplete({}, { aestheicsSense: 1 })} className="btn-accent" style={{ width: '100%', padding: '1rem', fontSize: '1.2rem' }}>Avançar de Era</button>
                    ) : (
                        <button onClick={startGame} className="btn-danger" style={{ width: '100%', padding: '1rem', fontSize: '1.2rem' }}>Tentar Novamente</button>
                    )}
                </Card>
            </div>
        );
    }

    const currentPhoto = FOTOS[currentIndex];

    // Calculando a diferença em relação ao ideal oculto para renderizar na tela
    // Dessa forma a foto só vai ficar em estado original de css `(1,1,1)`
    // se o jogador alinhar as variáveis com a posição aleatória do ideal.
    const renderBrightness = brightness - idealBrightness + 1;
    const renderContrast = contrast - idealContrast + 1;
    const renderSaturate = saturate - idealSaturate + 1;

    return (
        <div className="screen" style={{ width: '100%', flex: 1, display: 'flex', flexDirection: 'column', marginTop: '2.5rem' }}>
            <button style={{ position: "absolute", top: "1rem", left: "1rem", zIndex: 10, padding: "0.5rem 1rem", fontSize: "0.85rem", opacity: 0.8 }} className="btn-outline" onClick={onExit}>Sair</button>

            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', width: '100%' }}>
                <Card title={`Foto ${currentIndex + 1} de 7: ${currentPhoto.title}`}>

                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>

                        {/* Progresso Visual (Timer) */}
                        {started && (
                            <div style={{ width: '100%', maxWidth: '800px', height: '12px', backgroundColor: '#334155', borderRadius: '6px', overflow: 'hidden', margin: '-1rem 0 1rem 0' }}>
                                <div style={{
                                    height: '100%',
                                    width: `${progress}%`,
                                    backgroundColor: progress > 80 ? '#ef4444' : '#3b82f6',
                                    boxShadow: progress > 80 ? '0 0 10px #ef4444' : 'none',
                                    transition: 'width 0.1s linear, background-color 0.3s ease'
                                }} />
                            </div>
                        )}

                        {/* Imagem Container - Layout Lado a Lado Responsivo */}
                        <div style={{
                            width: '100%',
                            maxWidth: '800px',
                            height: '35vh',
                            minHeight: '180px',
                            maxHeight: '350px',
                            backgroundColor: '#0f172a',
                            borderRadius: '12px',
                            boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                            border: '4px solid #334155',
                            display: 'flex',
                            flexDirection: 'row',
                            position: 'relative'
                        }}>
                            {/* Edição */}
                            <div style={{ flex: 1, position: 'relative', borderRight: '2px solid #334155', overflow: 'hidden' }}>
                                <div style={{ position: 'absolute', top: '5px', left: '50%', transform: 'translateX(-50%)', backgroundColor: 'rgba(0,0,0,0.6)', padding: '2px 8px', borderRadius: '4px', fontSize: '10px', color: '#fff', zIndex: 10 }}>
                                    Edição
                                </div>
                                <img
                                    src={currentPhoto.url}
                                    alt="Edição"
                                    onLoad={handleImageLoad}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'contain',
                                        filter: `brightness(${renderBrightness}) contrast(${renderContrast}) saturate(${renderSaturate})`,
                                        transition: roundScore !== null ? 'filter 0.5s ease' : 'none'
                                    }}
                                />
                            </div>

                            {/* Original */}
                            <div style={{ flex: 1, position: 'relative', borderLeft: '2px solid #334155', overflow: 'hidden' }}>
                                <div style={{ position: 'absolute', top: '5px', left: '50%', transform: 'translateX(-50%)', backgroundColor: 'rgba(0,0,0,0.6)', padding: '2px 8px', borderRadius: '4px', fontSize: '10px', color: '#fff', zIndex: 10 }}>
                                    Original
                                </div>
                                <img
                                    src={currentPhoto.url}
                                    alt="Original"
                                    onLoad={handleImageLoad}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'contain'
                                    }}
                                />
                            </div>
                        </div>

                        {roundScore !== null && (
                            <div style={{ textAlign: 'center', animation: 'fadeIn 0.5s ease-in' }}>
                                <h3 style={{ fontSize: '2.5rem', color: roundScore >= 80 ? '#10b981' : (roundScore >= 50 ? '#eab308' : '#ef4444'), margin: 0 }}>
                                    {roundScore} pts
                                </h3>
                                <p style={{ color: '#94a3b8', fontSize: '1.2rem', margin: 0 }}>Acumulado: {totalScore} pts</p>
                            </div>
                        )}

                        {/* Controles Cegos */}
                        <div style={{
                            width: '100%',
                            maxWidth: '600px',
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                            gap: '0.8rem',
                            alignItems: 'end'
                        }}>

                            <div className="slider-group bg-slate-800 p-3 rounded-xl shadow-inner">
                                <label className="text-slate-300 font-semibold mb-2 block text-sm">
                                    Luz
                                </label>
                                <input
                                    disabled={roundScore !== null || isTimeUp}
                                    type="range" min="0" max="2" step="0.05"
                                    value={brightness} onChange={e => setBrightness(Number(e.target.value))}
                                    style={{ width: '100%' }}
                                />
                            </div>

                            <div className="slider-group bg-slate-800 p-3 rounded-xl shadow-inner">
                                <label className="text-slate-300 font-semibold mb-2 block text-sm">
                                    Contraste
                                </label>
                                <input
                                    disabled={roundScore !== null || isTimeUp}
                                    type="range" min="0" max="2" step="0.05"
                                    value={contrast} onChange={e => setContrast(Number(e.target.value))}
                                    style={{ width: '100%' }}
                                />
                            </div>

                            <div className="slider-group bg-slate-800 p-3 rounded-xl shadow-inner">
                                <label className="text-slate-300 font-semibold mb-2 block text-sm">
                                    Saturação
                                </label>
                                <input
                                    disabled={roundScore !== null || isTimeUp}
                                    type="range" min="0" max="2" step="0.05"
                                    value={saturate} onChange={e => setSaturate(Number(e.target.value))}
                                    style={{ width: '100%' }}
                                />
                            </div>

                            <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'center' }}>
                                {roundScore === null ? (
                                    <button onClick={() => { stopTimer(); confirmarFiltro(); }} className="btn-accent" style={{ padding: '0.8rem 2rem', fontSize: '1.2rem', width: '100%', maxWidth: '300px' }}>
                                        Confirmar Edição
                                    </button>
                                ) : (
                                    <button onClick={nextPhotoMenu} className="btn-accent" style={{ padding: '0.8rem 2rem', fontSize: '1.2rem', backgroundColor: '#3b82f6', width: '100%', maxWidth: '300px' }}>
                                        Próxima Foto ➔
                                    </button>
                                )}
                            </div>

                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}
