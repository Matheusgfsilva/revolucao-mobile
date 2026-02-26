import { useState, useEffect, useRef, useCallback } from 'react';

interface UseTimerResult {
    progress: number;
    isTimeUp: boolean;
    startTimer: () => void;
    stopTimer: () => void;
    resetTimer: () => void;
}

export function useTimer(durationSeconds: number): UseTimerResult {
    const [progress, setProgress] = useState(0);
    const [isTimeUp, setIsTimeUp] = useState(false);

    const startTimeRef = useRef<number | null>(null);
    const timerRef = useRef<number | null>(null);

    const startTimer = useCallback(() => {
        if (timerRef.current !== null) {
            clearInterval(timerRef.current);
        }
        setIsTimeUp(false);
        setProgress(0);
        startTimeRef.current = Date.now();

        timerRef.current = window.setInterval(() => {
            if (!startTimeRef.current) return;

            const elapsed = Date.now() - startTimeRef.current;
            const currentProgress = (elapsed / (durationSeconds * 1000)) * 100;

            if (currentProgress >= 100) {
                setProgress(100);
                setIsTimeUp(true);
                if (timerRef.current !== null) {
                    clearInterval(timerRef.current);
                    timerRef.current = null;
                }
            } else {
                setProgress(currentProgress);
            }
        }, 50);
    }, [durationSeconds]);

    const stopTimer = useCallback(() => {
        if (timerRef.current !== null) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }
    }, []);

    const resetTimer = useCallback(() => {
        if (timerRef.current !== null) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }
        setIsTimeUp(false);
        setProgress(0);
        startTimeRef.current = null;
    }, []);

    useEffect(() => {
        return () => {
            if (timerRef.current !== null) {
                clearInterval(timerRef.current);
            }
        };
    }, []);

    return { progress, isTimeUp, startTimer, stopTimer, resetTimer };
}
