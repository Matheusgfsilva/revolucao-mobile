import { StandardIntroCard } from '../../components/StandardIntroCard';

interface Era4MinigameIntroProps {
    onStart: () => void;
    onBack: () => void;
}

export function Era4MinigameIntro({ onStart, onBack }: Era4MinigameIntroProps) {
    return (
        <div className="screen center-content">
            <StandardIntroCard title="Como Jogar — Era 4: App Viral">
                <div style={{ textAlign: 'left', lineHeight: '1.6' }}>

                    <p style={{ marginBottom: '1.5rem', fontStyle: 'italic', opacity: 0.9 }}>
                        Era a época dos jogos simples...<br />
                        mas absurdamente viciantes.
                    </p>

                    <p style={{ fontWeight: 'bold', marginBottom: '1.5rem', textAlign: 'center', fontSize: '1.1rem' }}>
                        Um toque.<br />
                        Um erro.<br />
                        Game over.
                    </p>

                    <h3 style={{ color: 'var(--accent)', marginBottom: '1rem', marginTop: '0.5rem' }}>🎮 Como funciona o desafio</h3>

                    <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
                        <li>Toque na tela (ou pressione espaço) para fazer o pássaro voar.</li>
                        <li>Desvie dos canos.</li>
                        <li>Cada obstáculo superado vale 1 ponto.</li>
                        <li>Alcance 10 pontos para completar a missão.</li>
                    </ul>

                    <div style={{ backgroundColor: 'var(--bg)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', borderLeft: '3px solid var(--accent)' }}>
                        <h3 style={{ color: 'var(--warning)', marginBottom: '0.5rem', fontSize: '1.1rem' }}>⚠️ Atenção:</h3>
                        <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', color: 'var(--text-muted)' }}>
                            <li>Se encostar em um cano... acabou.</li>
                            <li>Se cair no chão... acabou.</li>
                        </ul>
                    </div>

                    <p style={{ fontWeight: 'bold', marginBottom: '1rem', textAlign: 'center', fontSize: '1.1rem' }}>
                        Reflexo e precisão são tudo.
                    </p>

                    <p style={{
                        fontWeight: 'bold',
                        marginBottom: '1.5rem',
                        textAlign: 'center',
                        fontSize: '0.95rem',
                        whiteSpace: 'nowrap',
                        maxWidth: '100%',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                    }}>
                        Um toque por vez — e nada de piscar.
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
