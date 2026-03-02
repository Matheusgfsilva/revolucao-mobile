import { StandardIntroCard } from '../../components/StandardIntroCard';

interface Era7MinigameIntroProps {
    onStart: () => void;
    onBack: () => void;
}

export function Era7MinigameIntro({ onStart, onBack }: Era7MinigameIntroProps) {
    return (
        <div className="screen center-content">
            <StandardIntroCard title="Como Jogar — Era 7: Algoritmo de Dancinha">
                <div style={{ textAlign: 'left', lineHeight: '1.6' }}>


                    <h3 style={{ color: 'var(--accent)', marginBottom: '1rem', marginTop: '0.5rem' }}>🎮 Como funciona o desafio:</h3>

                    <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
                        <li>Setas começarão a cair na tela.</li>
                        <li>Quando elas alcançarem os quadrados na parte inferior, pressione a tecla correspondente.</li>
                        <li>Cada acerto no tempo certo aumenta seu score.</li>
                        <li>Sequências corretas geram combo.</li>
                    </ul>

                    <div style={{ backgroundColor: 'var(--bg)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', borderLeft: '3px solid var(--accent)' }}>
                        <h3 style={{ color: 'var(--warning)', marginBottom: '0.5rem', fontSize: '1.1rem' }}>⚠️ Atenção:</h3>
                        <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', color: 'var(--text-muted)' }}>
                            <li>Pressionar antes ou depois do tempo reduz sua pontuação.</li>
                            <li>Errar quebra o combo.</li>
                            <li>O ritmo pode acelerar.</li>
                        </ul>
                    </div>

                    <h3 style={{ color: 'var(--success)', marginBottom: '0.5rem', fontSize: '1.1rem' }}>✅ Missão da Era:</h3>
                    <p style={{ marginBottom: '1.5rem' }}>
                        Acompanhar o ritmo e manter o maior combo possível até o fim.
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
                        No tempo certo… ou o algoritmo te ignora.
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
