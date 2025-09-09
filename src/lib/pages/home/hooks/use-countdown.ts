import { useState, useRef, useCallback } from 'react';

/**
 * Hook personalizado para gerenciar contadores regressivos
 *
 * Este hook fornece funcionalidade genérica de countdown, permitindo iniciar
 * um contador regressivo por uma duração específica e executar uma callback
 * quando o countdown chegar a zero.
 *
 * @returns {Object} Objeto contendo:
 *   - isCounting: boolean - Indica se o countdown está em andamento
 *   - countdown: number - Valor atual do contador
 *   - startCountdown: (duration: number, onComplete: () => void) => void
 *   - stopCountdown: () => void - Interrompe o countdown atual
 *
 * @example
 * ```tsx
 * const { isCounting, countdown, startCountdown } = useCountdown();
 *
 * const handleStart = () => {
 *   startCountdown(10, () => {
 *     console.log('Countdown finalizado!');
 *   });
 * };
 * ```
 *
 * @configuration
 * - Intervalo: 1000ms (1 segundo entre cada decremento)
 * - Valor inicial padrão: 5 segundos
 * - Auto-reset: countdown volta para 5 quando parado
 *
 * @note
 * Este hook é genérico e pode ser usado para qualquer tipo de countdown.
 * No contexto desta aplicação, é usado principalmente para feedback visual
 * durante o processo de validação facial.
 */
export const useCountdown = () => {
  const [isCounting, setIsCounting] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  /**
   * Inicia um countdown regressivo
   *
   * Define o estado de contagem como ativo, inicia o contador na duração
   * especificada e decrementa a cada segundo até chegar a zero.
   *
   * @param {number} duration - Duração do countdown em segundos
   * @param {() => void} onComplete - Callback executada quando o countdown chegar a zero
   */
  const startCountdown = useCallback((duration: number, onComplete: () => void) => {
    setIsCounting(true);
    setCountdown(duration);
    let count = 0;

    intervalRef.current = setInterval(() => {
      count++;
      setCountdown(duration - count);

      if (count >= duration) {
        clearInterval(intervalRef.current!);
        intervalRef.current = null;
        setIsCounting(false);
        onComplete();
      }
    }, 1000); // Decrementa a cada 1 segundo
  }, []);

  /**
   * Interrompe o countdown atual
   *
   * Limpa o intervalo ativo, redefine os estados e volta o countdown
   * para o valor padrão de 5 segundos.
   */
  const stopCountdown = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsCounting(false);
    setCountdown(5);
  }, []);

  return {
    isCounting,
    countdown,
    startCountdown,
    stopCountdown,
  };
};
