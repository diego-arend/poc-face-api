import { useState, useEffect } from 'react';
import * as faceapi from '@vladmandic/face-api';

/**
 * Hook personalizado para carregar os modelos de detecção facial do face-api.js
 *
 * Este hook gerencia o carregamento assíncrono dos modelos necessários para
 * a detecção facial em tempo real. Utiliza o modelo TinyFaceDetector que é
 * otimizado para performance em navegadores.
 *
 * @returns {Object} Objeto contendo:
 *   - isLoaded: boolean - Indica se os modelos foram carregados com sucesso
 *
 * @example
 * ```tsx
 * const { isLoaded } = useModelLoader();
 *
 * if (!isLoaded) {
 *   return <LoadingSpinner />;
 * }
 * ```
 *
 * @dependencies
 * - @vladmandic/face-api: Biblioteca de detecção facial
 * - Modelo: /model (diretório com arquivos .json e .bin do TinyFaceDetector)
 *
 * @configuration
 * - Modelo utilizado: TinyFaceDetector
 * - Arquivo de configuração: /model/tiny_face_detector_model.json
 * - Arquivos de pesos: /model/tiny_face_detector_model.bin
 */
export const useModelLoader = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const loadModels = async () => {
      try {
        // Carrega o modelo TinyFaceDetector do diretório /model
        // Este modelo é otimizado para detecção facial em tempo real
        await faceapi.nets.tinyFaceDetector.loadFromUri('/model');
        setIsLoaded(true);
      } catch (error) {
        console.error('Erro ao carregar modelos:', error);
      }
    };

    loadModels();
  }, []);

  return { isLoaded };
};
