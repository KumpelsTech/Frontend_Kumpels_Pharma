import { useCallback, useRef } from 'react';

/**
 * Hook personalizado que devuelve un callback debounced.
 * 
 * @param {(...args: any[]) => void} callback Función callback que se ejecutará después del tiempo de debounce.
 * @param {number} delay Tiempo en milisegundos para el debounce.
 * @returns {(...args: any[]) => void} Función callback debounced.
 */
function useDebounce(callback: any, delay: number): (...args: any[]) => void {

    const timer = useRef<number | undefined>(undefined);

    const debouncedCallback = useCallback((...args: any) => {
        if (timer.current) {
            clearTimeout(timer.current);
        }

        timer.current = window.setTimeout(() => {
            callback(...args);
        }, delay);

    }, [callback, delay]);

    return debouncedCallback;
}

export default useDebounce;
