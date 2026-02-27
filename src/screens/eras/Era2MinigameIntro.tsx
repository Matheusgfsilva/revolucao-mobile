import { StandardIntroCard } from '../../components/StandardIntroCard';

interface Era2MinigameIntroProps {
    onStart: () => void;
    onBack: () => void;
}

export function Era2MinigameIntro({ onStart, onBack }: Era2MinigameIntroProps) {
    return (
        <div className="screen center-content">
            <StandardIntroCard title="Como Jogar — Era 2: Cobrinha Clássica">
                <div style={{ textAlign: 'left', lineHeight: '1.6' }}>
                    <p style={{ fontStyle: 'italic', marginBottom: '1.5rem', opacity: 0.9 }}>
                        Antes de app.<br />
                        Antes de Wi-Fi.<br />
                        Antes de notificações infinitas.
                    </p>

                    <p style={{ fontWeight: 'bold', marginBottom: '1.5rem', textAlign: 'center', fontSize: '1.1rem' }}>
                        A diversão já vinha instalada de fábrica.
                    </p>

                    <p style={{ marginBottom: '1.5rem' }}>
                        A cobrinha virou lenda nos celulares antigos: tela pequena, botões físicos e aquela tensão de não bater na parede... nem em você mesmo.
                    </p>

                    <h3 style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>🎮 Como funciona o desafio:</h3>
                    <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
                        <li>Use as <strong>teclas de direção</strong> para controlar a cobrinha.</li>
                        <li>Coma as maçãs para crescer.</li>
                        <li>A cada maçã, você ganha pontos.</li>
                        <li>Quanto maior a cobrinha... maior o perigo.</li>
                    </ul>

                    <div style={{ backgroundColor: 'var(--bg)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', borderLeft: '3px solid var(--accent)' }}>
                        <h3 style={{ color: 'var(--warning)', marginBottom: '0.5rem', fontSize: '1.1rem' }}>⚠️ Cuidado:</h3>
                        <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', color: 'var(--text-muted)' }}>
                            <li>Encostou na parede? Fim de jogo.</li>
                            <li>Encostou no próprio corpo? Fim de jogo.</li>
                        </ul>
                    </div>

                    <h3 style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>✅ Missão da Era:</h3>
                    <p style={{ marginBottom: '1rem' }}>Complete o objetivo de maçãs e prove que você tem reflexos de 2005.</p>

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
                        Sem pause, sem tutorial — só você e a cobrinha.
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
