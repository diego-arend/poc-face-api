import React from 'react';

interface VideoStreamProps {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  isDetecting: boolean;
  videoLoaded: boolean;
  onVideoLoad: () => void;
}

/**
 * Componente para renderização do stream de vídeo com sobreposição de detecção
 *
 * Renderiza o elemento video da webcam com um canvas sobreposto para
 * visualização das detecções faciais. Inclui um guia visual (template)
 * circular quando a detecção está ativa para orientar o posicionamento
 * do rosto do usuário.
 *
 * @component
 * @param {VideoStreamProps} props - Propriedades do componente
 * @param {React.RefObject<HTMLVideoElement | null>} props.videoRef - Referência para o elemento video
 * @param {React.RefObject<HTMLCanvasElement | null>} props.canvasRef - Referência para o elemento canvas
 * @param {boolean} props.isDetecting - Indica se a detecção facial está ativa
 * @param {boolean} props.videoLoaded - Indica se o vídeo foi carregado
 * @param {() => void} props.onVideoLoad - Callback chamado quando o vídeo carrega
 *
 * @example
 * ```tsx
 * <VideoStream
 *   videoRef={videoRef}
 *   canvasRef={canvasRef}
 *   isDetecting={true}
 *   videoLoaded={true}
 *   onVideoLoad={() => setVideoLoaded(true)}
 * />
 * ```
 *
 * @styling
 * - Vídeo: w-full max-w-lg (largura máxima large), aspect-[4/3], rounded-lg, shadow-lg
 * - Canvas: absolute positioning sobre o vídeo, full width/height
 * - Template: border-4 border-dashed border-white, opacity-70, pointer-events none
 *
 * @video-attributes
 * - autoPlay: Inicia reprodução automaticamente
 * - muted: Silencia o áudio para evitar feedback
 * - playsInline: Reproduz em linha no iOS (evita fullscreen)
 *
 * @template-guide
 * - Forma: Círculo tracejado branco com 70% de opacidade
 * - Dimensões: 40% largura, 80% altura (formato oval alongado)
 * - Posicionamento: Centralizado no vídeo
 * - Visibilidade: Só aparece quando isDetecting && videoLoaded
 *
 * @responsiveness
 * - Vídeo responsivo com max-width para diferentes telas
 * - Template se ajusta proporcionalmente ao tamanho do vídeo
 * - Canvas segue exatamente as dimensões do vídeo
 *
 * @accessibility
 * - Elemento video com controles nativos do navegador
 * - Canvas invisível para leitores de tela (sobreposição)
 * - Template visual serve como guia não-verbal
 */
export const VideoStream: React.FC<VideoStreamProps> = ({
  videoRef,
  canvasRef,
  isDetecting,
  videoLoaded,
  onVideoLoad,
}) => {
  return (
    <div className="relative">
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        className="w-full max-w-lg aspect-[4/3] rounded-lg shadow-lg"
        onLoadedMetadata={onVideoLoad}
      />
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full"
      />
      {isDetecting && videoLoaded && (
        <div
          className="absolute border-4 border-dashed border-white rounded-full opacity-70"
          style={{
            width: '40%',
            height: '80%',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  );
};
