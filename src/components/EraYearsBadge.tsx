import { ERAS } from '../constants/eras';
import { GameState } from '../state/gameState';

interface EraYearsBadgeProps {
    state: GameState;
}

export function EraYearsBadge({ state }: EraYearsBadgeProps) {
    if (state.era === 0) return null; // Don't show on map

    const currentEra = ERAS.find(e => e.id === state.era);
    if (!currentEra) return null;

    return (
        <div style={{
            position: 'fixed',
            top: '1rem',
            right: '1rem',
            backgroundColor: 'rgba(0, 0, 0, 0.6)',
            color: 'white',
            padding: '0.5rem 1rem',
            borderRadius: '20px',
            fontSize: '0.9rem',
            fontWeight: 'bold',
            backdropFilter: 'blur(4px)',
            zIndex: 1000,
            boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
            border: '1px solid rgba(255,255,255,0.1)'
        }}>
            {currentEra.years}
        </div>
    );
}
