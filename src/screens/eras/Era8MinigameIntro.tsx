import { StandardIntroCard } from '../../components/StandardIntroCard';

interface Era8MinigameIntroProps {
    onStart: () => void;
    onBack: () => void;
}

export function Era8MinigameIntro({ onStart, onBack }: Era8MinigameIntroProps) {
    return (
        <div className="screen center-content">
            <StandardIntroCard title="Como Jogar — Era 8: IA & Fake News">
                <div style={{ textAlign: 'left', lineHeight: '1.6' }}>

                    <p style={{ marginBottom: '1.5rem', fontStyle: 'italic', opacity: 0.9 }}>
                        Nem tudo que parece real… é.
                    </p>

                    <h3 style={{ color: 'var(--accent)', marginBottom: '1rem', marginTop: '0.5rem' }}>🎮 Como funciona o desafio:</h3>

                    <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
                        <li>Duas imagens aparecerão na tela.</li>
                        <li>Você precisa decidir qual é REAL e qual é feita por IA.</li>
                        <li>Cada escolha conta como 1 rodada.</li>
                        <li>Você jogará 10 rodadas no total.</li>
                        <li>Cada acerto soma pontos.</li>
                    </ul>

                    <div style={{ backgroundColor: 'var(--bg)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', borderLeft: '3px solid var(--accent)' }}>
                        <h3 style={{ color: 'var(--warning)', marginBottom: '0.5rem', fontSize: '1.1rem' }}>⚠️ Atenção:</h3>
                        <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', color: 'var(--text-muted)' }}>
                            <li>Algumas imagens são extremamente convincentes.</li>
                            <li>Pequenos detalhes podem revelar a verdade.</li>
                            <li>Confie no olho… mas desconfie do óbvio.</li>
                        </ul>
                    </div>

                    <h3 style={{ color: 'var(--success)', marginBottom: '0.5rem', fontSize: '1.1rem' }}>✅ Missão da Era:</h3>
                    <p style={{ marginBottom: '1.5rem' }}>
                        Identificar corretamente pelo menos 6 de 10 imagens para provar que você não foi enganado.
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
                        Olhos atentos… ou a IA vence.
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
