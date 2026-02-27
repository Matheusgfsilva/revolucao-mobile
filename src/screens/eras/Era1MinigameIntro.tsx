import { StandardIntroCard } from '../../components/StandardIntroCard';

interface Era1MinigameIntroProps {
    onStart: () => void;
    onBack: () => void;
}

export function Era1MinigameIntro({ onStart, onBack }: Era1MinigameIntroProps) {
    return (
        <div className="screen center-content">
            <StandardIntroCard title="Como Jogar — Era 1: T9 & SMS">
                <div style={{ textAlign: 'left', lineHeight: '1.6' }}>

                    <h3 style={{ color: 'var(--accent)', marginBottom: '1rem', marginTop: '0.5rem' }}>📱 Como funciona o desafio</h3>

                    <p style={{ marginBottom: '1rem' }}>
                        Para escrever uma simples mensagem, era preciso paciência, memória e coordenação.
                    </p>

                    <p style={{ marginBottom: '1.5rem', fontStyle: 'italic', opacity: 0.9 }}>
                        Cada número escondia várias letras —<br />
                        e você precisava apertar a mesma tecla várias vezes até chegar na letra certa.
                    </p>

                    <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
                        <li>Confirme cada letra antes de continuar.</li>
                        <li>Se errar... apague.</li>
                    </ul>

                    <div style={{ backgroundColor: 'var(--bg)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', borderLeft: '3px solid var(--accent)' }}>
                        <ul style={{ listStyleType: 'none', paddingLeft: 0, color: 'var(--warning)', fontWeight: 'bold' }}>
                            <li style={{ marginBottom: '0.25rem' }}>Não existe autocorreção.</li>
                            <li style={{ marginBottom: '0.25rem' }}>Não existe previsão inteligente.</li>
                            <li>Não existe touchscreen.</li>
                        </ul>
                    </div>

                    <p style={{ fontWeight: 'bold', marginBottom: '2rem', textAlign: 'center', fontSize: '1.1rem' }}>
                        Só você...<br />
                        e o glorioso multitap.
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
