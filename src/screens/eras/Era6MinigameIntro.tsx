import { StandardIntroCard } from '../../components/StandardIntroCard';

interface Era6MinigameIntroProps {
    onStart: () => void;
    onBack: () => void;
}

export function Era6MinigameIntro({ onStart, onBack }: Era6MinigameIntroProps) {
    return (
        <div className="screen center-content">
            <StandardIntroCard title="Como Jogar — Era 6: Filtros & Feed Perfeito">
                <div style={{ textAlign: 'left', lineHeight: '1.6' }}>


                    <h3 style={{ color: 'var(--accent)', marginBottom: '1rem', marginTop: '0.5rem' }}>🎨 Como funciona o desafio:</h3>

                    <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
                        <li>Você receberá uma foto modificada.</li>
                        <li>Ajuste saturação, luz e contraste.</li>
                        <li>Seu objetivo é fazer a imagem voltar à sua versão original.</li>
                        <li>Observe com atenção: pequenos detalhes fazem diferença.</li>
                    </ul>

                    <div style={{ backgroundColor: 'var(--bg)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', borderLeft: '3px solid var(--accent)' }}>
                        <h3 style={{ color: 'var(--warning)', marginBottom: '0.5rem', fontSize: '1.1rem' }}>⚠️ Atenção:</h3>
                        <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', color: 'var(--text-muted)' }}>
                            <li>Exagerar na saturação pode distorcer as cores.</li>
                            <li>Luz demais apaga os detalhes.</li>
                            <li>Contraste excessivo pode destruir a profundidade da imagem.</li>
                        </ul>
                    </div>

                    <h3 style={{ color: 'var(--success)', marginBottom: '0.5rem', fontSize: '1.1rem' }}>✅ Missão da Era:</h3>
                    <p style={{ marginBottom: '1.5rem' }}>
                        Recriar a versão original da foto usando apenas seus ajustes manuais.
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
                        Sem filtro milagroso. Só seu olhar.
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
