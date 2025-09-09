import { useRef, useCallback, useState } from 'react';
import * as faceapi from '@vladmandic/face-api';

/**
 * Hook personalizado para detecção e validação facial
 *
 * Este hook gerencia todo o processo de detecção facial, incluindo a coleta
 * de scores ao longo do tempo, cálculo de média e validação baseada em
 * threshold configurável. Também controla o countdown visual durante o
 * processo de validação.
 *
 * @param {React.RefObject<HTMLVideoElement | null>} videoRef - Referência para o elemento video
 * @param {React.RefObject<HTMLCanvasElement | null>} canvasRef - Referência para o elemento canvas
 *
 * @returns {Object} Objeto contendo:
 *   - isCounting: boolean - Indica se o processo de validação está em andamento
 *   - countdown: number - Contador regressivo em segundos
 *   - validateFaceDetection: (duration: number, onSuccess: Function, onFailure: Function) => void
 *   - stopValidation: () => void - Função para interromper o processo de validação
 *
 * @example
 * ```tsx
 * const { validateFaceDetection, isCounting, countdown } = useFaceDetection(videoRef, canvasRef);
 *
 * const handleValidation = () => {
 *   validateFaceDetection(
 *     5, // duração em segundos
 *     (imageData) => console.log('Sucesso:', imageData),
 *     () => console.log('Falha na validação')
 *   );
 * };
 * ```
 *
 * @dependencies
 * - @vladmandic/face-api: Para detecção facial
 * - TinyFaceDetector: Modelo de detecção utilizado
 *
 * @configuration
 * - FACE_VALIDATION_SCORE: 0.85 (threshold mínimo para validação)
 * - Input Size: 224x224 pixels (resolução do detector)
 * - Score Threshold: 0.5 (threshold mínimo para detecção inicial)
 * - Intervalo de amostragem: 1000ms (1 segundo entre cada detecção)
 *
 * @algorithm
 * 1. Coleta scores de detecção por N segundos
 * 2. Calcula a média dos scores coletados
 * 3. Compara com FACE_VALIDATION_SCORE
 * 4. Se aprovado: captura imagem e chama onSuccess
 * 5. Se reprovado: chama onFailure
 */
export const useFaceDetection = (
  videoRef: React.RefObject<HTMLVideoElement | null>,
  canvasRef: React.RefObject<HTMLCanvasElement | null>
) => {
  const scoresRef = useRef<number[]>([]);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isCounting, setIsCounting] = useState(false);
  const [countdown, setCountdown] = useState(5);

  // Threshold de validação facial - deve ser maior que este valor para ser considerado válido
  const FACE_VALIDATION_SCORE = 0.85;

  /**
   * Obtém o score de detecção facial atual
   *
   * Executa uma única detecção facial no frame atual do vídeo e retorna
   * o score de confiança da detecção (0-1).
   *
   * @returns {Promise<number>} Score da detecção (0-1)
   */
  const getFaceScore = useCallback(async () => {
    if (!videoRef.current) return 0;

    try {
      const detection = await faceapi.detectSingleFace(
        videoRef.current,
        new faceapi.TinyFaceDetectorOptions({
          inputSize: 224, // Resolução de entrada do detector
          scoreThreshold: 0.5, // Threshold mínimo para considerar detecção válida
        })
      );
      return detection ? detection.score : 0;
    } catch (error) {
      console.error('Erro na detecção:', error);
      return 0;
    }
  }, [videoRef]);

  /**
   * Captura uma imagem do canvas atual
   *
   * Desenha o frame atual do vídeo no canvas e retorna os dados da imagem
   * em formato base64 (data URL).
   *
   * @returns {string | null} Dados da imagem em formato data URL ou null se falhar
   */
  const captureImage = useCallback(() => {
    if (!canvasRef.current || !videoRef.current) return null;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/png');
      return dataUrl;
    }
    return null;
  }, [canvasRef, videoRef]);

  /**
   * Executa o processo completo de validação facial
   *
   * Coleta scores de detecção por um período determinado, calcula a média
   * e valida contra o threshold configurado.
   *
   * @param {number} duration - Duração da validação em segundos
   * @param {(imageData: string) => void} onSuccess - Callback chamado em caso de sucesso
   * @param {() => void} onFailure - Callback chamado em caso de falha
   */
  const validateFaceDetection = useCallback(async (
    duration: number,
    onSuccess: (imageData: string) => void,
    onFailure: () => void
  ) => {
    setIsCounting(true);
    setCountdown(duration);
    scoresRef.current = [];
    let count = 0;

    const timer = setInterval(async () => {
      if (count < duration) {
        const score = await getFaceScore();
        console.log('Score da amostra:', score);
        scoresRef.current.push(score);
        count++;
        setCountdown(duration - count);
      } else {
        clearInterval(timer);
        setIsCounting(false);

        // Calcula a média dos scores coletados
        const average = scoresRef.current.reduce((a, b) => a + b, 0) / scoresRef.current.length;

        if (average > FACE_VALIDATION_SCORE) {
          const imageData = captureImage();
          if (imageData) {
            onSuccess(imageData);
          }
        } else {
          onFailure();
        }
      }
    }, 1000); // Intervalo de 1 segundo entre detecções

    timeoutRef.current = timer;
  }, [getFaceScore, captureImage]);

  /**
   * Interrompe o processo de validação em andamento
   *
   * Limpa o timer, redefine os estados e limpa o array de scores.
   */
  const stopValidation = useCallback(() => {
    if (timeoutRef.current) {
      clearInterval(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsCounting(false);
    setCountdown(5);
    scoresRef.current = [];
  }, []);

  return {
    isCounting,
    countdown,
    validateFaceDetection,
    stopValidation,
  };
};
