export interface GameState {
    era: number;
    maxEraUnlocked: number;
    decisoes: Record<string, string | number | boolean>;
    upgrades: {
        internetBoost: number;
        cameraBoost: number;
        algoritmoBoost: number;
    };
}

export const INITIAL_STATE: GameState = {
    era: 0, // 0 = Map, >0 = Era ID
    maxEraUnlocked: 1,
    decisoes: {},
    upgrades: {
        internetBoost: 0,
        cameraBoost: 0,
        algoritmoBoost: 0,
    },
};

export type GameAction =
    | { type: 'COMPLETE_ERA'; payload: { eraId: number; decisoes?: Record<string, any>; upgrades?: Partial<GameState['upgrades']> } }
    | { type: 'SET_ERA'; payload: number }
    | { type: 'RESET_PROGRESS' }
    | { type: 'LOAD_STATE'; payload: GameState }
    | { type: 'UNLOCK_ALL_ERAS' };

export function gameReducer(state: GameState, action: GameAction): GameState {
    switch (action.type) {
        case 'COMPLETE_ERA': {
            const { eraId, decisoes, upgrades } = action.payload;
            const nextUnlocked = Math.max(state.maxEraUnlocked, eraId + 1);
            return {
                ...state,
                era: 0, // Voltar para o mapa
                maxEraUnlocked: nextUnlocked,
                decisoes: { ...state.decisoes, ...decisoes },
                upgrades: { ...state.upgrades, ...upgrades },
            };
        }
        case 'SET_ERA':
            return { ...state, era: action.payload };
        case 'RESET_PROGRESS':
            return INITIAL_STATE;
        case 'LOAD_STATE':
            return action.payload;
        case 'UNLOCK_ALL_ERAS':
            return {
                ...state,
                maxEraUnlocked: 9,
                decisoes: {
                    ...state.decisoes,
                    wonQuiz: true
                }
            };
        default:
            return state;
    }
}
