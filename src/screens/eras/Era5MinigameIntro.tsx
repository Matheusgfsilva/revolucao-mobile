import { StandardIntroCard } from '../../components/StandardIntroCard';

interface Era5MinigameIntroProps {
    onStart: () => void;
    onBack: () => void;
}

export function Era5MinigameIntro({ onStart, onBack }: Era5MinigameIntroProps) {
    return (
        <div className="screen center-content">
            <StandardIntroCard title="Como Jogar — Era 5: Perfil do Facebook (Raiz)">
                <div style={{ textAlign: 'left', lineHeight: '1.6' }}>

                    <p style={{ marginBottom: '1.5rem', marginTop: '0.5rem' }}>
                        Aqui o rolê era simples: montar seu perfil e deixar ele com a sua cara — do jeito que a internet era naquela época.
                    </p>

                    <h3 style={{ color: 'var(--accent)', marginBottom: '1rem', marginTop: '0.5rem' }}>📘 Como funciona o desafio:</h3>

                    <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
                        <li>Escolha uma foto de perfil (JPG/PNG).</li>
                        <li>Preencha seu nome e sua idade.</li>
                        <li>Escreva seu curso / ocupação.</li>
                        <li>No "Sobre mim", escreva uma mini descrição (estilo 2009).</li>
                        <li>Ao salvar, seu perfil ficará visível na lateral direita da tela de seleção de eras até o fim do jogo (ou até reiniciar a jornada).</li>
                    </ul>

                    <div style={{ backgroundColor: 'var(--bg)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', borderLeft: '3px solid var(--accent)' }}>
                        <h3 style={{ color: 'var(--accent)', marginBottom: '0.5rem', marginTop: 0, fontSize: '1.1rem' }}>💡 Dica de época:</h3>
                        <ul style={{ listStyleType: 'none', paddingLeft: 0, color: 'var(--warning)', fontWeight: 'bold' }}>
                            <li style={{ marginBottom: '0.25rem' }}>Menos era mais.</li>
                            <li style={{ marginBottom: '0.25rem' }}>Uma frase simples já virava identidade.</li>
                            <li>"Gosto de música, amigos e viver." já era praticamente um manifesto.</li>
                        </ul>
                    </div>

                    <h3 style={{ color: 'var(--accent)', marginBottom: '0.5rem', marginTop: '1.5rem' }}>✅ Missão da Era:</h3>
                    <p style={{ marginBottom: '1.5rem' }}>
                        Criar seu perfil clássico — como se você tivesse acabado de "entrar na rede".
                    </p>

                    <p style={{ fontWeight: 'bold', marginBottom: '2rem', textAlign: 'center', fontSize: '1.1rem' }}>
                        Sem algoritmo. Sem nota. Só você... e seu perfil.
                    </p>
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                    <button onClick={onBack} className="btn-outline" style={{ flex: 1, padding: '1rem' }}>
                        Voltar
                    </button>
                    <button onClick={onStart} className="btn-accent" style={{ flex: 1, padding: '1rem' }}>
                        Começar
                    </button>
                </div>
            </StandardIntroCard>
        </div>
    );
}
