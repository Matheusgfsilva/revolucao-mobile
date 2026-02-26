import { useState } from 'react';
import { Card } from '../../components/Card';
import { GameState } from '../../state/gameState';
import { EraHistoricalIntro } from '../../components/EraHistoricalIntro';

interface EraProps { state: GameState; onComplete: (decisoes?: Record<string, any>, upgrades?: any) => void; onExit: () => void; }

export function EraFinalIA({ onComplete, onExit }: EraProps) {
    const [started, setStarted] = useState(false);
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

    if (!started) {
        return (
            <EraHistoricalIntro
                title="A Era da Inteligência Artificial"
                years="2020–Atualidade"
                description={
                    <>
                        <p>Com o avanço da computação em nuvem, big data e aprendizado de máquina, a Inteligência Artificial passou a fazer parte do cotidiano. Ferramentas como ChatGPT e Gemini demonstraram que a IA não é mais algo distante, mas uma tecnologia capaz de conversar, criar textos, gerar imagens e auxiliar em tarefas complexas em tempo real.</p>
                        <ul style={{ listStyleType: 'disc', marginTop: '1rem', paddingLeft: '1.5rem' }}>
                            <li>Assistentes virtuais cada vez mais naturais e inteligentes.</li>
                            <li>IA generativa capaz de produzir textos, imagens e códigos.</li>
                            <li>Algoritmos recomendando conteúdos personalizados.</li>
                            <li>Modelos como ChatGPT e Gemini ampliando o acesso à criação assistida por IA.</li>
                            <li>A automação inteligente transformando estudo, trabalho e entretenimento.</li>
                        </ul>
                        <p>A Inteligência Artificial representa uma nova fase da revolução digital: não apenas conectividade e redes sociais, mas máquinas capazes de aprender, interpretar e criar. Essa era marca a transição para um mundo onde humanos e sistemas inteligentes interagem constantemente, redefinindo produtividade, criatividade e comunicação.</p>
                    </>
                }
                images={[
                    {
                        src: "https://upload.wikimedia.org/wikipedia/commons/6/69/Artificial_neural_network.svg",
                        caption: "Redes neurais artificiais são a base de muitos sistemas modernos de IA.",
                    },
                    {
                        src: "https://upload.wikimedia.org/wikipedia/commons/3/3a/Artificial_Intelligence_%26_AI_%26_Machine_Learning_-_30212411048.jpg",
                        caption: "Assistentes baseados em IA se tornaram parte do cotidiano digital.",
                    }
                ]}
                onStart={() => setStarted(true)}
                onExit={onExit}
            />
        );
    }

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
