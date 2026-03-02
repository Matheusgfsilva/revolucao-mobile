import { useState, useEffect } from 'react';
import { Card } from '../../components/Card';
import { GameState } from '../../state/gameState';
import { EraHistoricalIntro } from '../../components/EraHistoricalIntro';
import { Era1MinigameIntro } from './Era1MinigameIntro';

interface EraProps { state: GameState; onComplete: (decisoes?: Record<string, any>, upgrades?: any) => void; onExit: () => void; }

const PALAVRAS_ALVO = [
    "celular",
    "teclado",
    "bateria",
    "antena",
    "torpedo",
    "chamada",
    "numero",
    "contato",
    "recado",
    "alarme",
    "correio",
    "memoria"
];

const T9_MAP: Record<string, string[]> = {
    '2': ['a', 'b', 'c'],
    '3': ['d', 'e', 'f'],
    '4': ['g', 'h', 'i'],
    '5': ['j', 'k', 'l'],
    '6': ['m', 'n', 'o'],
    '7': ['p', 'q', 'r', 's'],
    '8': ['t', 'u', 'v'],
    '9': ['w', 'x', 'y', 'z'],
    '0': [' ']
};

export function Era1T9({ onComplete, onExit }: EraProps) {
    const [step, setStep] = useState<'eraIntro' | 'minigameIntro' | 'game'>('eraIntro');
    const [targetFormatado, setTargetFormatado] = useState('');
    const [textoDigitado, setTextoDigitado] = useState('');

    // Controle da edição atual
    const [teclaAtual, setTeclaAtual] = useState<string | null>(null);
    const [indiceLetra, setIndiceLetra] = useState(0);
    const [erroMsg, setErroMsg] = useState<string | null>(null);

    // Selecionar frase aleatória
    const sortearFrase = () => {
        const randomIndex = Math.floor(Math.random() * PALAVRAS_ALVO.length);
        setTargetFormatado(PALAVRAS_ALVO[randomIndex]);
        setTextoDigitado('');
        setTeclaAtual(null);
        setIndiceLetra(0);
    };

    // Roll initial target on mount
    useEffect(() => {
        sortearFrase();
    }, []);

    // Calcula o caractere atual sendo editado
    const charSendoEditado = teclaAtual ? T9_MAP[teclaAtual][indiceLetra] : '';

    const validarPalavra = (novoTexto: string) => {
        if (novoTexto.length === targetFormatado.length) {
            if (novoTexto.toLowerCase() !== targetFormatado.toLowerCase()) {
                setErroMsg("❌ Palavra incorreta.\nTente novamente.");
                setTimeout(() => {
                    setErroMsg(null);
                    setTextoDigitado('');
                }, 2000);
            }
        }
    };

    const handleKeyPress = (num: string) => {
        if (erroMsg || !T9_MAP[num]) return;

        if (teclaAtual === num) {
            // Cicla pelas opções
            setIndiceLetra((prev) => (prev + 1) % T9_MAP[num].length);
        } else {
            if (textoDigitado.length >= targetFormatado.length) return;
            // Nova tecla pressionada: apenas define a nova edição (sem confirmar automático)
            setTeclaAtual(num);
            setIndiceLetra(0);
        }
    };

    const handleConfirmar = () => {
        if (erroMsg) return;
        if (teclaAtual) {
            const novoTexto = textoDigitado + charSendoEditado;
            setTextoDigitado(novoTexto);
            setTeclaAtual(null);
            setIndiceLetra(0);
            validarPalavra(novoTexto);
        }
    };

    const handleEspaco = () => {
        if (erroMsg || textoDigitado.length >= targetFormatado.length) return;
        setTeclaAtual(null);
        const novoTexto = textoDigitado + ' ';
        setTextoDigitado(novoTexto);
        validarPalavra(novoTexto);
    };

    const handleApagar = () => {
        if (erroMsg) return;
        // Se há caractere sendo editado, apaga ele
        if (teclaAtual) {
            setTeclaAtual(null);
            setIndiceLetra(0);
        } else {
            // Senão, apaga a última letra do texto confirmado
            setTextoDigitado((prev) => prev.slice(0, -1));
        }
    };

    const verificarVitoria = () => {
        return textoDigitado.trim().toLowerCase() === targetFormatado.trim().toLowerCase();
    };

    // Keyboard support
    useEffect(() => {
        const handleGlobalKeyDown = (e: KeyboardEvent) => {
            if (step !== 'game' || venceu) return;

            if (e.key >= '0' && e.key <= '9') {
                handleKeyPress(e.key);
            } else if (e.key === 'Backspace') {
                handleApagar();
            } else if (e.key === 'Enter') {
                handleConfirmar();
            } else if (e.key === ' ') {
                e.preventDefault(); // Evita scrollar a página com espaço
                handleEspaco();
            }
        };

        window.addEventListener('keydown', handleGlobalKeyDown);
        return () => window.removeEventListener('keydown', handleGlobalKeyDown);
    }, [step, teclaAtual, indiceLetra, charSendoEditado, textoDigitado]);

    const venceu = verificarVitoria();

    if (step === 'eraIntro') {
        return (
            <EraHistoricalIntro
                title="Era Pré-Smartphone"
                years="1995–2005"
                description={
                    <>
                        <p>No início, os celulares eram focados apenas em ligações básicas. Aos poucos, o SMS revolucionou a comunicação, mas digitar exigia paciência usando o <strong>teclado físico T9 (multitap)</strong>.</p>
                        <ul style={{ listStyleType: 'disc' }}>
                            <li>Custo por mensagem enviada</li>
                            <li>Internet móvel (WAP) praticamente inexistente</li>
                            <li>Telas minúsculas e monocromáticas</li>
                        </ul>
                        <p>Marcas como <strong>Nokia</strong> (ex: 3310), <strong>Motorola</strong> (V3) e <strong>Siemens</strong> dominavam as ruas.</p>
                    </>
                }
                images={[
                    { src: 'https://s2-techtudo.glbimg.com/8TDfa_-hI-U_tup2kFpX_hr4WWg=/0x0:1000x577/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_08fbf48bc0524877943fe86e43087e7a/internal_photos/bs/2017/l/X/HsEu22TvifwZlQ9joyfg/passo-1.jpg', caption: 'O indestrutível Nokia 3310' },
                    { src: 'https://s2-techtudo.glbimg.com/d7ph_mpjX6U0SkVU0RszdeorMrQ=/1200x/smart/filters:cover():strip_icc()/i.s3.glbimg.com/v1/AUTH_08fbf48bc0524877943fe86e43087e7a/internal_photos/bs/2019/V/X/yqoE7TSfy5MlDFKDfZrw/aea7a675b1ae89200b3a8329f36e51d3-970-80.jpg', caption: 'O clássico de flip Motorola V3' }
                ]}
                onStart={() => setStep('minigameIntro')}
                onExit={onExit}
            />
        );
    }

    if (step === 'minigameIntro') {
        return (
            <Era1MinigameIntro
                onStart={() => setStep('game')}
                onBack={() => setStep('eraIntro')}
            />
        );
    }



    return (
        <div className="screen center-content">
            <button style={{ position: "absolute", top: "1rem", left: "1rem", zIndex: 10, padding: "0.5rem 1rem", fontSize: "0.85rem", opacity: 0.8 }} className="btn-outline" onClick={onExit}>Sair</button>
            <Card title="Era 1: T9 & SMS">
                <p>Mostre que você domina a arte ancestral do multitap!</p>

                <div style={{ backgroundColor: 'var(--bg)', padding: '1rem', borderRadius: '8px', marginBottom: '1rem', textAlign: 'center' }}>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Alvo:</p>
                    <p style={{ fontSize: '1.2rem', fontWeight: 'bold', letterSpacing: '1px' }}>{targetFormatado}</p>
                </div>

                <div style={{ fontSize: '1.5rem', minHeight: '3rem', marginBottom: '1rem', letterSpacing: '6px', wordBreak: 'break-all', textAlign: 'center' }}>
                    <span style={{ color: 'var(--text)' }}>{textoDigitado}</span>
                    {charSendoEditado ? (
                        <span className="t9-current-char" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>{charSendoEditado}</span>
                    ) : (
                        textoDigitado.length < targetFormatado.length && (
                            <span className="t9-current-char" style={{ color: 'var(--border)', opacity: 0.8 }}>_</span>
                        )
                    )}
                    <span style={{ color: 'var(--border)', opacity: 0.4 }}>
                        {'_'.repeat(Math.max(0, targetFormatado.length - textoDigitado.length - 1))}
                    </span>
                </div>

                <div style={{ minHeight: '3.5rem', marginBottom: '0.5rem', textAlign: 'center' }}>
                    {erroMsg && (
                        <div style={{ color: '#ef4444', animation: 'fadeIn 0.3s', fontWeight: 'bold' }}>
                            {erroMsg.split('\n').map((line, i) => <div key={i}>{line}</div>)}
                        </div>
                    )}
                </div>

                {!venceu && (
                    <div className="t9-grid">
                        <button className="btn-outline t9-btn" disabled><span>1</span><span></span></button>
                        <button className="btn-outline t9-btn" onClick={() => handleKeyPress('2')}><span>2</span><span>abc</span></button>
                        <button className="btn-outline t9-btn" onClick={() => handleKeyPress('3')}><span>3</span><span>def</span></button>
                        <button className="btn-outline t9-btn" onClick={() => handleKeyPress('4')}><span>4</span><span>ghi</span></button>
                        <button className="btn-outline t9-btn" onClick={() => handleKeyPress('5')}><span>5</span><span>jkl</span></button>
                        <button className="btn-outline t9-btn" onClick={() => handleKeyPress('6')}><span>6</span><span>mno</span></button>
                        <button className="btn-outline t9-btn" onClick={() => handleKeyPress('7')}><span>7</span><span>pqrs</span></button>
                        <button className="btn-outline t9-btn" onClick={() => handleKeyPress('8')}><span>8</span><span>tuv</span></button>
                        <button className="btn-outline t9-btn" onClick={() => handleKeyPress('9')}><span>9</span><span>wxyz</span></button>
                        <button className="btn-outline t9-btn" style={{ gridColumn: '2' }} onClick={() => handleKeyPress('0')}><span>0</span><span>_</span></button>
                    </div>
                )}

                {!venceu && (
                    <div className="t9-controls" style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginTop: '1rem' }}>
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                            <button className="btn-danger" style={{ flex: 1 }} onClick={handleApagar}>Apagar</button>
                            <button className="btn-accent" style={{ flex: 1 }} onClick={handleConfirmar}>Confirmar Letra</button>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <button className="btn-outline" style={{ padding: '0.8rem 2rem' }} onClick={sortearFrase}>Nova Palavra</button>
                        </div>
                    </div>
                )}

                {venceu && (
                    <div style={{ marginTop: '1rem' }}>
                        <p style={{ color: 'var(--accent)', fontWeight: 'bold', fontSize: '1.25rem', marginBottom: '1rem' }}>Concluído!</p>
                        <button onClick={() => onComplete()} className="btn-accent" style={{ padding: '1rem 2rem' }}>Avançar Era</button>
                    </div>
                )}

                {!venceu && (
                    <p style={{ marginTop: '1rem', fontSize: '0.85rem' }}>Dica: pressione a tecla váras vezes para ciclar. Clique em "Confirmar" antes de passar para a próxima letra do mesmo número.</p>
                )}
            </Card>
        </div>
    );
}
