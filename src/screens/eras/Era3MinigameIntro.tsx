import { StandardIntroCard } from '../../components/StandardIntroCard';

interface Era3MinigameIntroProps {
    onStart: () => void;
    onBack: () => void;
}

export function Era3MinigameIntro({ onStart, onBack }: Era3MinigameIntroProps) {
    return (
        <div className="screen center-content">
            <StandardIntroCard title="Como Jogar — Era 3: Caça ao Sinal">
                <div style={{ textAlign: 'left', lineHeight: '1.6' }}>

                    <p style={{ marginBottom: '1.5rem', fontStyle: 'italic', opacity: 0.9 }}>
                        Era 2G/3G... e o sinal sumia do nada. Hora de fazer a clássica 'caça ao sinal'.
                    </p>

                    <h3 style={{ color: 'var(--accent)', marginBottom: '1rem', marginTop: '0.5rem' }}>📶 Como funciona o desafio</h3>

                    <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
                        <li>Arraste o celular pelo mapa para procurar o melhor ponto.</li>
                        <li>A barrinha de sinal acima te guia: quanto mais cheia, mais perto do lugar certo.</li>
                        <li>Quando o sinal atingir o máximo, a missão completa.</li>
                    </ul>

                    <div style={{ backgroundColor: 'var(--bg)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', borderLeft: '3px solid var(--accent)' }}>
                        <ul style={{ listStyleType: 'none', paddingLeft: 0, color: 'var(--warning)', fontWeight: 'bold' }}>
                            <li style={{ marginBottom: '0.25rem' }}>Às vezes é um cantinho específico...</li>
                            <li>como na vida real: perto da janela, mais alto, e com fé.</li>
                        </ul>
                    </div>

                    <p style={{ fontWeight: 'bold', marginBottom: '2rem', textAlign: 'center', fontSize: '1.1rem' }}>
                        Não é magia — é só achar o ponto certo.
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
