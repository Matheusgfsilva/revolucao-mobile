import { useState } from 'react';
import { Card } from '../../components/Card';
import { GameState } from '../../state/gameState';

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
        setupRandomDefects();
    };

    const nextPhotoMenu = () => {
        if (currentIndex < FOTOS.length - 1) {
            setCurrentIndex(prev => prev + 1);
            setupRandomDefects();
        } else {
            setIsGameOver(true);
        }
    };

    const confirmarFiltro = () => {
        // Calculation Error based on absolute distance to the generated ideals
        const errB = Math.abs(idealBrightness - brightness);
        const errC = Math.abs(idealContrast - contrast);
        const errS = Math.abs(idealSaturate - saturate);

        // Weigh errors
        const totalError = (errB * 0.9) + (errC * 0.9) + (errS * 1.0);

        // Tolerance mapping
        let calculatedScore = Math.floor(100 - (totalError * 120));

        if (totalError < 0.08) calculatedScore = 100;

        if (calculatedScore < 0) calculatedScore = 0;
        if (calculatedScore > 100) calculatedScore = 100;

        setRoundScore(calculatedScore);
        setTotalScore(prev => prev + calculatedScore);
    };

    if (!started) {
        return (
            <div className="screen center-content">
                <button
                    style={{ position: "absolute", top: "1rem", left: "1rem", zIndex: 10, padding: "0.5rem 1rem", fontSize: "0.85rem", opacity: 0.8 }}
                    className="btn-outline"
                    onClick={onExit}
                >
                    Sair
                </button>
                <div className="bg-slate-800 border border-slate-700/50 rounded-2xl p-6 md:p-8 shadow-2xl max-w-3xl w-full my-8">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-emerald-400 mb-2">
                        Era 6: O Filtro Ideal (Instagram)
                    </h1>

                    <h2 className="text-xl md:text-2xl font-semibold text-slate-300 mb-6">
                        2010–2016
                    </h2>

                    <p className="text-slate-300 text-lg mb-6 leading-relaxed">
                        A cultura da imagem impera. Tirar uma foto não é mais suficiente, a estética exige uma curadoria perfeita. Com o surgimento dos filtros e ferramentas de edição rápidas, todos buscam a perfeição inalcançável.
                    </p>

                    <ul className="list-disc list-inside space-y-3 mb-8 text-slate-300 text-lg">
                        <li><span className="font-semibold text-white">Objetivo:</span> Você receberá 7 fotos que sofreram distorções pesadas.</li>
                        <li><span className="font-semibold text-white">Sua Missão:</span> Use os sliders para retornar as imagens ao seu estado "Perfeito" (Original e Centralizada).</li>
                        <li><span className="font-semibold text-white">Pontuação:</span> Quanto mais próximo do perfeito, maior sua nota. Para vencer, faça no mínimo <strong className="text-emerald-400">400 Pontos</strong>.</li>
                    </ul>

                    <button
                        onClick={startGame}
                        className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 px-6 rounded-xl transition duration-300 transform hover:scale-[1.01] shadow-lg shadow-emerald-500/20 text-xl tracking-wide"
                    >
                        Começar Edição
                    </button>
                </div>
            </div>
        );
    }

    if (isGameOver) {
        const venceu = totalScore >= 400;
        return (
            <div className="screen center-content">
                <Card title="Resultado: A Estética Perfeita?">
                    <div style={{ textAlign: 'center', margin: '2rem 0' }}>
                        <h2 style={{ fontSize: '3rem', color: venceu ? '#10b981' : '#ef4444', marginBottom: '0.5rem' }}>
                            {totalScore} / 700
                        </h2>
                        <p style={{ fontSize: '1.2rem', color: '#94a3b8' }}>Você precisava de 400 pontos.</p>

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

                        {/* Imagem Container - MAIOR E SEM CORTES MAS COM TAMANHO MAXIMO RELATIVO */}
                        <div style={{
                            width: '100%',
                            maxWidth: '800px',
                            height: '45vh',
                            minHeight: '250px',
                            backgroundColor: '#0f172a',
                            borderRadius: '12px',
                            boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                            overflow: 'hidden',
                            border: '4px solid #334155',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            position: 'relative'
                        }}>
                            {/* Imagem Inteira Contida sem crop */}
                            <img
                                src={currentPhoto.url}
                                alt={currentPhoto.title}
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'contain',
                                    filter: `brightness(${renderBrightness}) contrast(${renderContrast}) saturate(${renderSaturate})`,
                                    transition: roundScore !== null ? 'filter 0.5s ease' : 'none'
                                }}
                            />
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
                        <div style={{ width: '100%', maxWidth: '600px', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>

                            <div className="slider-group bg-slate-800 p-4 rounded-xl shadow-inner">
                                <label className="text-slate-300 font-semibold mb-2 block">
                                    Luz
                                </label>
                                <input
                                    disabled={roundScore !== null}
                                    type="range" min="0" max="2" step="0.05"
                                    value={brightness} onChange={e => setBrightness(Number(e.target.value))}
                                    style={{ width: '100%' }}
                                />
                            </div>

                            <div className="slider-group bg-slate-800 p-4 rounded-xl shadow-inner">
                                <label className="text-slate-300 font-semibold mb-2 block">
                                    Contraste
                                </label>
                                <input
                                    disabled={roundScore !== null}
                                    type="range" min="0" max="2" step="0.05"
                                    value={contrast} onChange={e => setContrast(Number(e.target.value))}
                                    style={{ width: '100%' }}
                                />
                            </div>

                            <div className="slider-group bg-slate-800 p-4 rounded-xl shadow-inner">
                                <label className="text-slate-300 font-semibold mb-2 block">
                                    Saturação
                                </label>
                                <input
                                    disabled={roundScore !== null}
                                    type="range" min="0" max="2" step="0.05"
                                    value={saturate} onChange={e => setSaturate(Number(e.target.value))}
                                    style={{ width: '100%' }}
                                />
                            </div>

                            {roundScore === null ? (
                                <button onClick={confirmarFiltro} className="btn-accent mt-4" style={{ padding: '1rem', fontSize: '1.3rem' }}>
                                    Confirmar Edição
                                </button>
                            ) : (
                                <button onClick={nextPhotoMenu} className="btn-accent mt-4" style={{ padding: '1rem', fontSize: '1.3rem', backgroundColor: '#3b82f6' }}>
                                    Próxima Foto ➔
                                </button>
                            )}

                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}
