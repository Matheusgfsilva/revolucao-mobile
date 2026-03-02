import React, { useReducer, useEffect } from 'react';
import { INITIAL_STATE, gameReducer } from './state/gameState';
import { loadState, saveState } from './state/storage';

import { EraYearsBadge } from './components/EraYearsBadge';
import { HomeScreen } from './screens/HomeScreen';
import { MapScreen } from './screens/MapScreen';
import { EndScreen } from './screens/EndScreen';

import { Era1T9 } from './screens/eras/Era1T9';
import { Era2Snake } from './screens/eras/Era2Snake';
import { Era3Network } from './screens/eras/Era3Network';
import { Era4Apps } from './screens/eras/Era4Apps';
import { FacebookProfileEra } from './screens/eras/FacebookProfileEra';
import { Era6Filters } from './screens/eras/Era6Filters';
import { Era7TikTok } from './screens/eras/Era7TikTok';
import { EraFinalIA } from './screens/eras/EraFinalIA';
import { AnimatedBackground } from './components/AnimatedBackground';
import { useFacebookProfile } from './hooks/useFacebookProfile';

export default function App() {
    const [state, dispatch] = useReducer(gameReducer, INITIAL_STATE);
    const [isLoaded, setIsLoaded] = React.useState(false);
    const [isHome, setIsHome] = React.useState(true);
    const [hasSave, setHasSave] = React.useState(false);

    useEffect(() => {
        const saved = loadState();
        if (saved) {
            setHasSave(true);
            // Don't auto-load, wait for "Continuar"
        }
        setIsLoaded(true);
    }, []);

    useEffect(() => {
        if (!isHome && isLoaded) {
            saveState(state);
        }
    }, [state, isHome, isLoaded]);

    if (!isLoaded) return <div>Carregando...</div>;

    const handleNewGame = () => {
        const { clearFacebookProfile } = useFacebookProfile();
        clearFacebookProfile();
        dispatch({ type: 'RESET_PROGRESS' });
        setIsHome(false);
    };

    const handleContinue = () => {
        const saved = loadState();
        if (saved) {
            dispatch({ type: 'LOAD_STATE', payload: saved });
            setIsHome(false);
        }
    };

    const handleReset = () => {
        if (window.confirm('Tem certeza? Todo o progresso será perdido.')) {
            const { clearFacebookProfile } = useFacebookProfile();
            clearFacebookProfile();
            dispatch({ type: 'RESET_PROGRESS' });
            setIsHome(true);
            setHasSave(false);
        }
    };

    const handleUnlockAll = () => {
        dispatch({ type: 'UNLOCK_ALL_ERAS' });
        setHasSave(true);
        saveState({
            ...state,
            maxEraUnlocked: 9,
            decisoes: { ...state.decisoes, wonQuiz: true }
        });
        setIsHome(false);
    };

    const handleCompleteEra = (eraId: number, decisoes = {}, upgrades = {}) => {
        dispatch({ type: 'COMPLETE_ERA', payload: { eraId, decisoes, upgrades } });
    };

    const handleSelectEra = (eraId: number) => {
        dispatch({ type: 'SET_ERA', payload: eraId });
    };

    const handleExitEra = () => {
        dispatch({ type: 'SET_ERA', payload: 0 }); // Voltar para o mapa
    };

    if (isHome) {
        return <HomeScreen onNewGame={handleNewGame} onContinue={handleContinue} hasSave={hasSave} onUnlockAll={handleUnlockAll} />;
    }

    // Se o era for -1, pode indicar que terminou, mas vamos usar MaxEraUnlocked ou o MapScreen.
    return (
        <>
            <AnimatedBackground />
            <EraYearsBadge state={state} />

            {state.era === 0 && <MapScreen state={state} onSelectEra={handleSelectEra} onReset={handleReset} />}

            {state.era === 1 && <Era1T9 state={state} onComplete={(dec, up) => handleCompleteEra(1, dec, up)} onExit={handleExitEra} />}
            {state.era === 2 && <Era2Snake state={state} onComplete={(dec, up) => handleCompleteEra(2, dec, up)} onExit={handleExitEra} />}
            {state.era === 3 && <Era3Network state={state} onComplete={(dec, up) => handleCompleteEra(3, dec, up)} onExit={handleExitEra} />}
            {state.era === 4 && <Era4Apps state={state} onComplete={(dec, up) => handleCompleteEra(4, dec, up)} onExit={handleExitEra} />}
            {state.era === 5 && <FacebookProfileEra state={state} onComplete={(dec, up) => handleCompleteEra(5, dec, up)} onExit={handleExitEra} />}
            {state.era === 6 && <Era6Filters state={state} onComplete={(dec, up) => handleCompleteEra(6, dec, up)} onExit={handleExitEra} />}
            {state.era === 7 && <Era7TikTok state={state} onComplete={(dec, up) => handleCompleteEra(7, dec, up)} onExit={handleExitEra} />}
            {state.era === 8 && <EraFinalIA state={state} onComplete={(dec, up) => handleCompleteEra(8, dec, up)} onExit={handleExitEra} />}

            {state.era === 0 && state.maxEraUnlocked > 8 && (
                <EndScreen state={state} onReset={handleReset} />
            )}
        </>
    );
}
