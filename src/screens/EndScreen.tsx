import { GameState } from '../state/gameState';
import { Card } from '../components/Card';

interface EndScreenProps {
    state: GameState;
    onReset: () => void;
}

export function EndScreen({ state, onReset }: EndScreenProps) {
    const wonQuiz = Boolean(state.decisoes.wonQuiz);

    let titulo = '';
    let descricao = '';

    if (wonQuiz) {
        titulo = 'Parabéns!';
        descricao = 'Você concluiu todas as eras da evolução mobile com sucesso! Parabéns por ter passado e evoluído por todas as eras que geraram o aparelho celular atual.';
    } else {
        titulo = 'Fim de Jogo';
        descricao = 'Infelizmente você não conseguiu concluir a evolução mobile. Tente novamente!';
    }

    return (
        <div className="screen center-content">
            <Card title={titulo}>
                <p style={{ marginTop: '1rem', marginBottom: '2rem', fontSize: '1.2rem' }}>
                    {descricao}
                </p>

                <button onClick={onReset} className="btn-accent">
                    Jogar Novamente
                </button>
            </Card>
        </div>
    );
}
