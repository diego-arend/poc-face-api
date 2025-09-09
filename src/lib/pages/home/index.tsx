import { useEffect, useRef, useState } from "react";
import * as faceapi from "@vladmandic/face-api";

const Home = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isDetecting, setIsDetecting] = useState(false);
  const [isCounting, setIsCounting] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [alertMessage, setAlertMessage] = useState<string | null>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const scoresRef = useRef<number[]>([]);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const FACE_VALIDATION_SCORE = 0.85; // Ajustado para ser mais rigoroso com o novo threshold

  // Configurações otimizadas para detecção em tempo real:
  // - inputSize: 224 (reduzido de 512) para melhor performance
  // - scoreThreshold: 0.5 (aumentado de 0.1) para reduzir falsos positivos
  // - FACE_VALIDATION_SCORE: 0.7 para consistência com o threshold

  useEffect(() => {
    const loadModelsAndStartVideo = async () => {
      try {
        await faceapi.nets.tinyFaceDetector.loadFromUri("/model");

        setIsLoaded(true);
        await startVideo();
      } catch (error) {
        console.error("Erro ao carregar modelos:", error);
      }
    };
    loadModelsAndStartVideo();
  }, []);

  const startVideo = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsDetecting(true);
      }
    } catch (error) {
      console.error("Erro ao acessar webcam:", error);
    }
  };

  const stopVideo = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      }
    }
    setIsDetecting(false);
    setIsCounting(false);
    setCountdown(5);
    setCapturedImage(null);
    setAlertMessage(null);
    setVideoLoaded(false);
    scoresRef.current = [];
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const captureImage = () => {
    if (!canvasRef.current || !videoRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL("image/png");
      setCapturedImage(dataUrl);
    }
  };

  const saveToLocalStorage = (dataUrl: string) => {
    try {
      const randomId = Math.random().toString(36).substr(2, 9);
      const key = `image_${randomId}.png`;
      localStorage.setItem(key, dataUrl);
    } catch (error) {
      console.error("Erro ao salvar no local storage:", error);
    }
  };

  const confirmSave = () => {
    if (capturedImage) {
      saveToLocalStorage(capturedImage);
    }
    setCapturedImage(null);
    stopVideo();
    startVideo();
  };

  const cancelSave = () => {
    setCapturedImage(null);
    stopVideo();
    startVideo();
  };

  const getFaceScore = async () => {
    if (!videoRef.current) return 0;
    try {
      // Configurações otimizadas para detecção em tempo real com webcam
      const detection = await faceapi.detectSingleFace(
        videoRef.current,
        new faceapi.TinyFaceDetectorOptions({
          inputSize: 224, // Reduzido de 512 para melhor performance em tempo real
          scoreThreshold: 0.5, // Aumentado de 0.1 para reduzir falsos positivos
        })
      );
      return detection ? detection.score : 0;
    } catch (error) {
      console.error("Erro na detecção:", error);
      return 0;
    }
  };

  const startCounting = () => {
    setIsCounting(true);
    scoresRef.current = [];
    let count = 0;
    const timer = setInterval(async () => {
      if (count < 5) {
        const score = await getFaceScore();
        console.log("Score da amostra:", score);
        scoresRef.current.push(score);
        count++;
        setCountdown(5 - count);
      } else {
        clearInterval(timer);
        const average =
          scoresRef.current.reduce((a, b) => a + b, 0) /
          scoresRef.current.length;
        if (average > FACE_VALIDATION_SCORE) {
          captureImage();
        } else {
          setAlertMessage(
            "Não foi possível detectar sua face. O processo será reinciado."
          );
          setTimeout(() => {
            setAlertMessage(null);
            stopVideo();
            startVideo();
          }, 2000);
        }
      }
    }, 1000);
    timeoutRef.current = timer;
  };

  return (
    <div className="flex flex-col items-center justify-center gap-8 text-center">
      <h1>Verificação de Face</h1>
      {!isLoaded && <p>Carregando modelos...</p>}
      {isLoaded && !isDetecting && <></>}
      {isDetecting && (
        <>
          <p className="text-center">
            Posicione o rosto na figura ao centro da imagem e aguarde por 5
            segundos. Fixe o olhar para camêra. Evite movimentos durante o tempo
            de captura.
          </p>
          <button
            onClick={startCounting}
            disabled={isCounting}
            className="px-4 py-2 bg-green-500 text-white rounded disabled:bg-gray-500"
          >
            Iniciar Contagem de 5 Segundos
          </button>
        </>
      )}
      <div className="flex flex-col gap-8">
        <div className={`relative ${capturedImage ? "hidden" : ""}`}>
          <video
            ref={videoRef}
            autoPlay
            muted
            className="w-full max-w-lg aspect-[4/3]"
            onLoadedMetadata={() => {
              if (canvasRef.current) {
                canvasRef.current.width = videoRef.current!.videoWidth;
                canvasRef.current.height = videoRef.current!.videoHeight;
              }
              setVideoLoaded(true);
            }}
          />
          <canvas ref={canvasRef} className="absolute top-0 left-0" />
          {isDetecting && videoLoaded && (
            <div
              className="absolute border-4 border-dashed border-white"
              style={{
                width: "40%",
                height: "80%",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                pointerEvents: "none",
                borderRadius: "50% / 30%",
              }}
            />
          )}
        </div>
        {alertMessage && (
          <p className="text-red-500 bg-white p-2 rounded">{alertMessage}</p>
        )}
        {capturedImage && (
          <div className="flex flex-col items-center gap-4 relative z-10">
            <img
              src={capturedImage}
              alt="Imagem capturada"
              className="w-full max-w-sm h-auto"
            />
            <div className="flex gap-4">
              <button
                onClick={confirmSave}
                className="px-4 py-2 bg-green-500 text-white rounded"
              >
                Salvar
              </button>
              <button
                onClick={cancelSave}
                className="px-4 py-2 bg-red-500 text-white rounded"
              >
                Cancelar
              </button>
            </div>
          </div>
        )}
      </div>
      {isCounting && (
        <p className="text-white bg-black p-2 rounded">
          Aguarde imóvel por {countdown} segundos com o rosto no template.
        </p>
      )}
    </div>
  );
};

export default Home;
