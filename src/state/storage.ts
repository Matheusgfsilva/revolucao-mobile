import { GameState } from './gameState';

const STORAGE_KEY = 'mobile_evolution_save';

export function saveState(state: GameState): void {
    try {
        const serialized = JSON.stringify(state);
        localStorage.setItem(STORAGE_KEY, serialized);
    } catch (e) {
        console.error('Failed to save state', e);
    }
}

export function loadState(): GameState | null {
    try {
        const serialized = localStorage.getItem(STORAGE_KEY);
        if (serialized === null) {
            return null;
        }
        return JSON.parse(serialized) as GameState;
    } catch (e) {
        console.error('Failed to load state', e);
        return null;
    }
}
