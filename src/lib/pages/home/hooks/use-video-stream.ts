import { useRef, useState, useCallback } from 'react';

/**
 * Hook personalizado para gerenciar o stream de vídeo da webcam
 *
 * Este hook encapsula toda a lógica relacionada ao acesso e controle da webcam,
 * incluindo a inicialização do stream de vídeo, configuração do canvas para
 * sobreposição de detecção facial e limpeza de recursos.
 *
 * @returns {Object} Objeto contendo:
 *   - videoRef: React.RefObject<HTMLVideoElement> - Referência para o elemento video
 *   - canvasRef: React.RefObject<HTMLCanvasElement> - Referência para o elemento canvas
 *   - isDetecting: boolean - Indica se a detecção facial está ativa
 *   - videoLoaded: boolean - Indica se o vídeo foi carregado e está pronto
 *   - startVideo: () => Promise<void> - Função para iniciar o stream da webcam
 *   - stopVideo: () => void - Função para parar o stream e limpar recursos
 *   - handleVideoLoad: () => void - Handler chamado quando o vídeo carrega
 *
 * @example
 * ```tsx
 * const { videoRef, canvasRef, startVideo, isDetecting } = useVideoStream();
 *
 * useEffect(() => {
 *   if (modelsLoaded) {
 *     startVideo();
 *   }
 * }, [modelsLoaded, startVideo]);
 * ```
 *
 * @dependencies
 * - MediaDevices API: Para acesso à webcam
 * - Canvas API: Para renderização de sobreposições de detecção
 *
 * @configuration
 * - Resolução de vídeo: Padrão do dispositivo (não especificada)
 * - Formato: Video-only stream (audio: false)
 * - Canvas: Dimensionado automaticamente para corresponder ao vídeo
 *
 * @permissions
 * - Requer permissão do usuário para acessar a câmera
 * - Tratamento de erro para casos de permissão negada
 */
export const useVideoStream = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDetecting, setIsDetecting] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);

  /**
   * Inicia o stream de vídeo da webcam
   *
   * Solicita permissão do usuário e configura o stream de vídeo no elemento video.
   * Define o estado isDetecting como true quando bem-sucedido.
   */
  const startVideo = useCallback(async () => {
    try {
      // Solicita acesso à câmera com configurações básicas
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsDetecting(true);
      }
    } catch (error) {
      console.error('Erro ao acessar webcam:', error);
    }
  }, []);

  /**
   * Para o stream de vídeo e limpa os recursos
   *
   * Interrompe todas as tracks do MediaStream, remove a referência do vídeo
   * e limpa o canvas. Redefine os estados para o estado inicial.
   */
  const stopVideo = useCallback(() => {
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }

    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      }
    }

    setIsDetecting(false);
    setVideoLoaded(false);
  }, []);

  /**
   * Handler chamado quando o vídeo é carregado
   *
   * Configura as dimensões do canvas para corresponder ao vídeo
   * e marca o vídeo como carregado.
   */
  const handleVideoLoad = useCallback(() => {
    if (canvasRef.current && videoRef.current) {
      canvasRef.current.width = videoRef.current.videoWidth;
      canvasRef.current.height = videoRef.current.videoHeight;
    }
    setVideoLoaded(true);
  }, []);

  return {
    videoRef,
    canvasRef,
    isDetecting,
    videoLoaded,
    startVideo,
    stopVideo,
    handleVideoLoad,
  };
};
