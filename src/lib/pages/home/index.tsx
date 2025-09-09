import { useState, useEffect } from "react";
import { useModelLoader } from "./hooks/use-model-loader";
import { useVideoStream } from "./hooks/use-video-stream";
import { useFaceDetection } from "./hooks/use-face-detection";
import { useImageCapture } from "./hooks/use-image-capture";
import { LoadingSpinner } from "./components/loading-spinner";
import { VideoStream } from "./components/video-stream";
import { AlertMessage } from "./components/alert-message";
import { CountdownTimer } from "./components/countdown-timer";
import { ImagePreview } from "./components/image-preview";

/**
 * Página principal da aplicação de verificação facial
 *
 * Componente principal que orquestra todo o fluxo de verificação facial,
 * desde o carregamento dos modelos até a captura e armazenamento da imagem.
 * Utiliza uma arquitetura modular com hooks especializados e componentes
 * reutilizáveis para manter a separação de responsabilidades.
 *
 * @component
 *
 * @architecture
 * - **useModelLoader**: Carrega modelos de detecção facial do face-api.js
 * - **useVideoStream**: Gerencia acesso e controle da webcam
 * - **useFaceDetection**: Coordena detecção facial e validação
 * - **useImageCapture**: Gerencia captura e armazenamento de imagens
 * - **Componentes UI**: Renderizam interface baseada no estado da aplicação
 *
 * @workflow
 * 1. Carregamento dos modelos de IA (TinyFaceDetector)
 * 2. Inicialização automática da webcam
 * 3. Exibição do stream de vídeo com template de posicionamento
 * 4. Validação facial por 5 segundos com cálculo de média de scores
 * 5. Captura de imagem se validação passar (score > 0.85)
 * 6. Preview da imagem com opção de salvar ou cancelar
 * 7. Reinício automático do processo após salvar/cancelar
 *
 * @state-management
 * - Estados locais: alertMessage (mensagens de erro)
 * - Estados dos hooks: isLoaded, isDetecting, isCounting, capturedImage
 * - Comunicação: Callbacks entre hooks para coordenação
 *
 * @ux-flow
 * - Loading inicial: Spinner enquanto carrega modelos
 * - Inicialização: "Inicializando câmera..." durante setup da webcam
 * - Pronto: Template circular guia posicionamento do rosto
 * - Validação: Countdown de 5 segundos com instruções
 * - Sucesso: Preview da imagem capturada
 * - Falha: Mensagem de erro + webcam permanece ativa para nova tentativa
 *
 * @error-handling
 * - Modelo não carrega: Spinner permanente (não tratado)
 * - Webcam negada: Não tratado (fallback do navegador)
 * - Detecção falha: Mensagem de erro + webcam permanece ativa
 * - Canvas falha: Não tratado (raramente ocorre)
 *
 * @performance
 * - Modelos carregados uma vez na inicialização
 * - Webcam inicializada automaticamente após carregamento
 * - Detecção em tempo real com TinyFaceDetector otimizado
 * - Canvas limpo automaticamente entre sessões
 *
 * @accessibility
 * - Instruções textuais claras para o usuário
 * - Contraste adequado em todos os componentes
 * - Estados desabilitados visualmente indicados
 * - Mensagens de erro descritivas
 *
 * @dependencies
 * - @vladmandic/face-api: Para detecção facial
 * - React hooks: useState, useEffect para state management
 * - Tailwind CSS: Para estilização responsiva
 * - MediaDevices API: Para acesso à webcam
 *
 * @limitations
 * - Requer câmera funcional no dispositivo
 * - Requer permissões de câmera concedidas
 * - Funciona apenas em navegadores modernos
 * - Não suporta múltiplas câmeras
 * - Armazenamento limitado ao localStorage
 */
const Home = () => {
  // Hooks para gerenciar funcionalidades
  const { isLoaded } = useModelLoader();
  const {
    videoRef,
    canvasRef,
    isDetecting,
    videoLoaded,
    startVideo,
    stopVideo,
    handleVideoLoad,
  } = useVideoStream();
  const {
    isCounting,
    countdown,
    validateFaceDetection,
  } = useFaceDetection(videoRef, canvasRef);
  const {
    capturedImage,
    saveToLocalStorage,
    setCapturedImageData,
    clearCapturedImage,
  } = useImageCapture();

  const [alertMessage, setAlertMessage] = useState<string | null>(null);

  // Iniciar vídeo automaticamente quando os modelos estiverem carregados
  useEffect(() => {
    if (isLoaded) {
      startVideo();
    }
  }, [isLoaded, startVideo]);

  /**
   * Inicia o processo de validação facial
   *
   * Executa validação por 5 segundos, capturando scores de detecção
   * e calculando a média. Em caso de sucesso, exibe preview da imagem.
   * Em caso de falha, mostra mensagem de erro e permite nova tentativa
   * mantendo a webcam ativa.
   */
  const handleStartDetection = () => {
    validateFaceDetection(
      5,
      (imageData) => {
        setCapturedImageData(imageData);
      },
      () => {
        setAlertMessage("Não foi possível detectar sua face. Tente novamente.");
        setTimeout(() => {
          setAlertMessage(null);
        }, 3000);
      }
    );
  };

  /**
   * Confirma e salva a imagem capturada
   *
   * Salva a imagem no localStorage, limpa o estado e reinicia
   * o processo de captura para permitir nova validação.
   */
  const handleConfirmSave = () => {
    if (capturedImage) {
      saveToLocalStorage(capturedImage);
      clearCapturedImage();
      stopVideo();
      setTimeout(() => startVideo(), 500);
    }
  };

  /**
   * Cancela a operação de salvar imagem
   *
   * Descarta a imagem capturada e reinicia o processo de captura
   * sem salvar nada no localStorage.
   */
  const handleCancelSave = () => {
    clearCapturedImage();
    stopVideo();
    setTimeout(() => startVideo(), 500);
  };

  return (
    <div className="flex flex-col items-center justify-center gap-8 text-center">
      <h1>Verificação de Face</h1>
      {!isLoaded && <LoadingSpinner message="Carregando modelos de detecção facial..." />}
      {isLoaded && !isDetecting && (
        <div className="text-center space-y-4">
          <p className="text-lg text-gray-600 max-w-md">
            Inicializando câmera...
          </p>
        </div>
      )}
      {isDetecting && (
        <>
          <p className="text-center">
            Posicione o rosto na figura ao centro da imagem e aguarde por 5
            segundos. Fixe o olhar para camêra. Evite movimentos durante o tempo
            de captura.
          </p>
          <button
            onClick={handleStartDetection}
            disabled={isCounting}
            className="px-4 py-2 bg-green-500 text-white rounded disabled:bg-gray-500"
          >
            Iniciar Contagem de 5 Segundos
          </button>
        </>
      )}
      <div className="flex flex-col gap-8">
        {isLoaded && (
          <VideoStream
            videoRef={videoRef}
            canvasRef={canvasRef}
            isDetecting={isDetecting}
            videoLoaded={videoLoaded}
            onVideoLoad={handleVideoLoad}
          />
        )}
        {alertMessage && (
          <AlertMessage message={alertMessage} />
        )}
        {capturedImage && (
          <ImagePreview
            imageSrc={capturedImage}
            onConfirm={handleConfirmSave}
            onCancel={handleCancelSave}
          />
        )}
      </div>
      {isCounting && (
        <CountdownTimer
          isCounting={isCounting}
          countdown={countdown}
        />
      )}
    </div>
  );
};

export default Home;
