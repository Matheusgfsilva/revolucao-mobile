import { useState, useEffect } from 'react';
import { Card } from '../../components/Card';
import { GameState } from '../../state/gameState';
import { EraHistoricalIntro } from '../../components/EraHistoricalIntro';
import { Era8MinigameIntro } from './Era8MinigameIntro';
import Confetti from 'react-confetti';
import { useWindowSize } from 'react-use';

interface EraProps { state: GameState; onComplete: (decisoes?: Record<string, any>, upgrades?: any) => void; onExit: () => void; }

const ALL_ROUNDS = [
    {
        id: 1,
        real: 'https://picsum.photos/id/10/400/300', // Natureza real
        fake: 'https://picsum.photos/id/11/400/300', // Paisagem "IA"
    },
    {
        id: 2,
        real: 'https://picsum.photos/id/22/400/300', // Caminho real
        fake: 'https://picsum.photos/id/24/400/300', // Livro "IA"
    },
    {
        id: 3,
        real: 'https://picsum.photos/id/30/400/300', // Caneca real
        fake: 'https://picsum.photos/id/33/400/300', // Objeto "IA"
    },
    {
        id: 4,
        real: 'https://picsum.photos/id/40/400/300', // Animais
        fake: 'https://picsum.photos/id/43/400/300', // Textura "IA"
    },
    {
        id: 5,
        real: 'https://picsum.photos/id/60/400/300', // Escritório
        fake: 'https://picsum.photos/id/64/400/300', // Retrato "IA"
    },
    {
        id: 6,
        real: 'https://picsum.photos/id/75/400/300', // Urbano
        fake: 'https://picsum.photos/id/76/400/300', // Urbano "IA"
    },
    {
        id: 7,
        real: 'https://picsum.photos/id/112/400/300', // Trigo
        fake: 'https://picsum.photos/id/113/400/300', // Trigo "IA"
    },
    {
        id: 8,
        real: 'https://picsum.photos/id/140/400/300', // Árvore
        fake: 'https://picsum.photos/id/141/400/300', // Árvore "IA"
    },
    {
        id: 9,
        real: 'https://picsum.photos/id/160/400/300', // Celular
        fake: 'https://picsum.photos/id/161/400/300', // Celular "IA"
    },
    {
        id: 10,
        real: 'https://picsum.photos/id/200/400/300', // Boi
        fake: 'https://picsum.photos/id/201/400/300', // Laptop "IA"
    }
];

export function EraFinalIA({ onComplete, onExit }: EraProps) {
    const [step, setStep] = useState<'eraIntro' | 'minigameIntro' | 'game'>('eraIntro');
    const [currentRound, setCurrentRound] = useState(0);
    const [score, setScore] = useState(0);
    const [mistakes, setMistakes] = useState(0);
    const [isFinished, setIsFinished] = useState(false);
    const [showResult, setShowResult] = useState(false);
    const [lastChoiceCorrect, setLastChoiceCorrect] = useState(false);
    const [timeLeft, setTimeLeft] = useState(5);
    const [realPosition, setRealPosition] = useState<'left' | 'right'>('left');
    const [showFinalScreen, setShowFinalScreen] = useState(false);
    const { width, height } = useWindowSize();

    const quizRounds = ALL_ROUNDS;

    const handleChoice = (isCorrect: boolean) => {
        if (isFinished || showResult) return;

        if (isCorrect) {
            setScore(prev => prev + 1);
        } else {
            setMistakes(prev => prev + 1);
        }

        setLastChoiceCorrect(isCorrect);
        setShowResult(true);

        if (currentRound + 1 >= quizRounds.length) {
            setIsFinished(true); // Termina as jogadas
        }
    };

    const handleNextRound = () => {
        if (isFinished) {
            setShowFinalScreen(true); // Abre a telinha final em vez de fechar
        } else {
            setCurrentRound(prev => prev + 1);
            setTimeLeft(5);
            setRealPosition(Math.random() > 0.5 ? 'left' : 'right');
            setShowResult(false);
        }
    };

    const handleFinishEra = () => {
        onComplete({ wonQuiz: score >= 6 }); // Envia o dado real de complete
    };

    const handleRetry = () => {
        setCurrentRound(0);
        setScore(0);
        setMistakes(0);
        setIsFinished(false);
        setShowResult(false);
        setLastChoiceCorrect(false);
        setTimeLeft(5);
        setRealPosition(Math.random() > 0.5 ? 'left' : 'right');
        setShowFinalScreen(false);
    };

    useEffect(() => {
        if (step !== 'game') return;
        if (timeLeft > 0 && !showResult && !isFinished && !showFinalScreen) {
            const timerId = setTimeout(() => setTimeLeft(prev => prev - 1), 1000);
            return () => clearTimeout(timerId);
        } else if (timeLeft === 0 && !showResult && !isFinished && !showFinalScreen) {
            handleChoice(false); // Time out = erro
        }
    }, [timeLeft, showResult, isFinished, showFinalScreen, currentRound, score, step]);

    const roundData = quizRounds[currentRound] || quizRounds[0];

    const leftImg = realPosition === 'left' ? roundData.real : roundData.fake;
    const isLeftReal = realPosition === 'left';

    const rightImg = realPosition === 'right' ? roundData.real : roundData.fake;
    const isRightReal = realPosition === 'right';

    // Tornando a foto "gerada por IA" mais sutil: um leve efeito plástico/suavizado em vez de super saturação
    const fakeFilter = "contrast(115%) saturate(105%) blur(0.4px)";

    if (step === 'eraIntro') {
        return (
            <EraHistoricalIntro
                title="Inteligência Artificial & Fake News"
                years="2016–Presente"
                description={
                    <>
                        <p>Com o avanço da inteligência artificial, a produção de conteúdo se tornou mais rápida, automatizada e extremamente realista. Ao mesmo tempo, a desinformação ganhou escala global, colocando em risco a confiança nas informações online.</p>
                        <ul style={{ listStyleType: 'disc' }}>
                            <li>Modelos de IA capazes de gerar textos, imagens e vídeos realistas.</li>
                            <li>Popularização de assistentes como ChatGPT e Gemini.</li>
                            <li>Deepfakes e conteúdos manipulados com aparência convincente.</li>
                            <li>Algoritmos que amplificam informações — verdadeiras ou falsas.</li>
                            <li>Dificuldade crescente em distinguir o que é real do que é fabricado.</li>
                        </ul>
                        <p>A era da IA trouxe inovação sem precedentes, mas também um novo desafio: desenvolver senso crítico digital em um mundo onde qualquer conteúdo pode parecer verdadeiro.</p>
                    </>
                }
                images={[
                    { src: '/images/ai_fake_1.jpg', caption: 'Exemplo de conteúdo gerado por IA' },
                    { src: 'https://images-ext-1.discordapp.net/external/uKx_0a3g8wbdgCjJ7Xu6MmA2foSGvRw-IGMLX8TmJIc/https/service-strapi-artifacts-a0b1c2d3.s3.eu-west-1.amazonaws.com/Deepfake_What_It_Is_How_It_s_Created_and_Why_You_Should_Be_Cautious_84e129cec0.webp?format=webp&width=1552&height=873', caption: 'Representação de deepfake e manipulação digital' }
                ]}
                onStart={() => setStep('minigameIntro')}
                onExit={onExit}
            />
        );
    }

    if (step === 'minigameIntro') {
        return (
            <Era8MinigameIntro
                onStart={() => {
                    setStep('game');
                }}
                onBack={() => setStep('eraIntro')}
            />
        );
    }

    if (showFinalScreen) {
        const isVictor = score >= 6;

        return (
            <>
                {isVictor && (
                    <div style={{ position: 'fixed', inset: 0, zIndex: 9999, pointerEvents: 'none' }}>
                        <Confetti
                            width={width}
                            height={height}
                            recycle={false}
                            numberOfPieces={800}
                            gravity={0.15}
                            colors={['#4ade80', '#38bdf8', '#fbbf24', '#f472b6', '#a855f6', '#ffffff']}
                        />
                    </div>
                )}
                <div className="screen center-content">
                    <Card title={isVictor ? "Parabéns!" : "Fim de Jogo"}>
                        <div style={{ textAlign: 'center', padding: '1rem' }}>
                            <div style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
                                {isVictor ? (
                                    <span style={{ color: '#4ade80', fontWeight: 'bold' }}>Você sobreviveu à desinformação!</span>
                                ) : (
                                    <span style={{ color: '#ef4444', fontWeight: 'bold' }}>A IA te enganou!</span>
                                )}
                            </div>

                            <p style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>
                                {isVictor
                                    ? 'Você concluiu todas as eras da evolução mobile com sucesso! Conseguiu distinguir a realidade da ficção construída por IA.'
                                    : `Você acertou ${score}/10. Precisa de pelo menos 6/10 para passar. Tente novamente.`}
                            </p>

                            <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', margin: '2rem 0', fontSize: '1.2rem' }}>
                                <div style={{ background: 'rgba(74, 222, 128, 0.1)', padding: '1rem', borderRadius: '8px', border: '1px solid #4ade80' }}>
                                    <div style={{ color: '#4ade80', fontWeight: 'bold', fontSize: '2rem' }}>{score}</div>
                                    Acertos
                                </div>
                                <div style={{ background: 'rgba(239, 68, 68, 0.1)', padding: '1rem', borderRadius: '8px', border: '1px solid #ef4444' }}>
                                    <div style={{ color: '#ef4444', fontWeight: 'bold', fontSize: '2rem' }}>{mistakes}</div>
                                    Erros
                                </div>
                            </div>

                            {isVictor ? (
                                <button className="btn-accent" onClick={handleFinishEra} style={{ padding: '1rem 3rem', fontSize: '1.2rem', marginTop: '1rem' }}>
                                    Continuar
                                </button>
                            ) : (
                                <button className="btn-danger" onClick={handleRetry} style={{ padding: '1rem 3rem', fontSize: '1.2rem', marginTop: '1rem' }}>
                                    Jogar novamente
                                </button>
                            )}
                        </div>
                    </Card>
                </div>
            </>
        );
    }

    return (
        <div className="screen center-content">
            <button style={{ position: "absolute", top: "1rem", left: "1rem", zIndex: 10, padding: "0.5rem 1rem", fontSize: "0.85rem", opacity: 0.8 }} className="btn-outline" onClick={onExit}>Sair</button>
            <Card title="Fase Final: IA & Fake News">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '1rem' }}>
                    <p style={{ margin: 0, fontWeight: 'bold' }}>Rodada {currentRound + 1} de {quizRounds.length} - Qual foto é VERDADEIRA?</p>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <div style={{ background: '#4ade80', color: '#0f172a', padding: '0.4rem 0.8rem', borderRadius: '8px', fontWeight: 'bold' }}>
                            Acertos: {score}
                        </div>
                        <div style={{ background: '#ef4444', color: 'white', padding: '0.4rem 0.8rem', borderRadius: '8px', fontWeight: 'bold' }}>
                            Erros: {mistakes}
                        </div>
                    </div>
                </div>

                {!showResult ? (
                    <div style={{ textAlign: 'center', margin: '0.5rem 0', fontSize: '2.5rem', fontWeight: 'bold', color: timeLeft <= 2 ? '#ef4444' : '#38bdf8', transition: 'color 0.3s' }}>
                        00:0{timeLeft}
                    </div>
                ) : (
                    <div style={{ textAlign: 'center', margin: '0.5rem 0', fontSize: '1.8rem', fontWeight: 'bold', color: lastChoiceCorrect ? '#4ade80' : '#ef4444' }}>
                        {lastChoiceCorrect ? 'Você Acertou! +1 Ponto' : 'Você Errou! (IA te enganou)'}
                    </div>
                )}

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '1rem', flexWrap: 'wrap' }}>
                    <div style={{ position: 'relative' }}>
                        <button
                            className="btn-outline"
                            style={{ padding: '0.5rem', border: showResult && isLeftReal ? '4px solid #4ade80' : showResult && !isLeftReal ? '4px solid #ef4444' : '2px solid transparent', borderRadius: '12px', overflow: 'hidden', cursor: showResult ? 'default' : 'pointer' }}
                            onClick={() => handleChoice(isLeftReal)}
                            disabled={showResult}
                        >
                            <img
                                src={leftImg}
                                alt="Imagem Esquerda"
                                style={{
                                    width: '280px', height: '200px', objectFit: 'cover', borderRadius: '8px',
                                    filter: isLeftReal ? 'none' : fakeFilter
                                }}
                            />
                        </button>
                        {showResult && (
                            <div style={{ position: 'absolute', bottom: '15px', left: '50%', transform: 'translateX(-50%)', background: isLeftReal ? '#4ade80' : '#ef4444', color: 'white', padding: '0.5rem 1rem', borderRadius: '20px', fontWeight: 'bold', fontSize: '1.2rem', boxShadow: '0 4px 6px rgba(0,0,0,0.3)' }}>
                                {isLeftReal ? 'REAL ✅' : 'FAKE 🤖'}
                            </div>
                        )}
                    </div>

                    <div style={{ position: 'relative' }}>
                        <button
                            className="btn-outline"
                            style={{ padding: '0.5rem', border: showResult && isRightReal ? '4px solid #4ade80' : showResult && !isRightReal ? '4px solid #ef4444' : '2px solid transparent', borderRadius: '12px', overflow: 'hidden', cursor: showResult ? 'default' : 'pointer' }}
                            onClick={() => handleChoice(isRightReal)}
                            disabled={showResult}
                        >
                            <img
                                src={rightImg}
                                alt="Imagem Direita"
                                style={{
                                    width: '280px', height: '200px', objectFit: 'cover', borderRadius: '8px',
                                    filter: isRightReal ? 'none' : fakeFilter
                                }}
                            />
                        </button>
                        {showResult && (
                            <div style={{ position: 'absolute', bottom: '15px', left: '50%', transform: 'translateX(-50%)', background: isRightReal ? '#4ade80' : '#ef4444', color: 'white', padding: '0.5rem 1rem', borderRadius: '20px', fontWeight: 'bold', fontSize: '1.2rem', boxShadow: '0 4px 6px rgba(0,0,0,0.3)' }}>
                                {isRightReal ? 'REAL ✅' : 'FAKE 🤖'}
                            </div>
                        )}
                    </div>
                </div>

                {showResult && (
                    <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                        <button className="btn-accent" onClick={handleNextRound} style={{ padding: '0.8rem 2rem', fontSize: '1.1rem' }}>
                            {isFinished ? 'Ver Resultado Final' : 'Próxima Foto'}
                        </button>
                    </div>
                )}
            </Card>
        </div>
    );
}
