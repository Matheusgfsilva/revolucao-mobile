import { GameState } from '../state/gameState';
import { Card } from '../components/Card';

interface EndScreenProps {
    state: GameState;
    onReset: () => void;
}

export function EndScreen({ state, onReset }: EndScreenProps) {
    const lucro = Boolean(state.decisoes.priorizouLucro);
    const saude = Boolean(state.decisoes.priorizouSaude);
    const banFake = Boolean(state.decisoes.baniuFakeNews);

    let titulo = 'Final Oculto';
    let descricao = 'Seu império de dados gerou resultados imprevisíveis.';

    if (lucro && !saude) {
        titulo = 'Império do Engajamento';
        descricao = 'Você priorizou o lucro e ignorou as consequências sociais. A humanidade está viciada nos seus produtos, rendendo bilhões, mas a saúde mental global está em declínio.';
    } else if (banFake && saude) {
        titulo = 'Plataforma Saudável';
        descricao = 'Você moderou os algoritmos buscando um equilíbrio. O crescimento parou, mas a internet se tornou um lugar menos tóxico. O lucro é modesto, porém estável.';
    } else if (!banFake && lucro) {
        titulo = 'Caos Informacional';
        descricao = 'Nenhuma moderação, apenas cliques. O lucro foi astronômico devido a virais caóticos, mas as fake news e extremismos dominaram a sociedade.';
    } else {
        // Default fallback
        titulo = 'A Era do Algoritmo';
        descricao = 'Você navegou pelo mercado tecnológico equilibrando forças, mas não assumiu nenhum lado extremo.';
    }

    return (
        <div className="screen center-content">
            <Card title={titulo}>
                <p style={{ marginTop: '1rem', marginBottom: '2rem' }}>
                    {descricao}
                </p>

                <button onClick={onReset} className="btn-accent">
                    Jogar Novamente
                </button>
            </Card >
        </div >
    );
}
