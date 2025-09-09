import { useState, useCallback } from 'react';

/**
 * Hook personalizado para gerenciar a captura e armazenamento de imagens
 *
 * Este hook gerencia o estado da imagem capturada durante o processo de
 * validação facial, incluindo armazenamento temporário no estado local
 * e persistência no localStorage do navegador.
 *
 * @returns {Object} Objeto contendo:
 *   - capturedImage: string | null - Dados da imagem capturada em formato data URL
 *   - saveToLocalStorage: (dataUrl: string) => void - Salva imagem no localStorage
 *   - setCapturedImageData: (imageData: string) => void - Define a imagem capturada
 *   - clearCapturedImage: () => void - Limpa a imagem capturada
 *
 * @example
 * ```tsx
 * const { capturedImage, setCapturedImageData, saveToLocalStorage } = useImageCapture();
 *
 * // Quando a validação for bem-sucedida
 * const handleSuccess = (imageData: string) => {
 *   setCapturedImageData(imageData);
 *   saveToLocalStorage(imageData);
 * };
 * ```
 *
 * @storage
 * - Utiliza localStorage para persistência das imagens
 * - Chaves geradas dinamicamente: image_${randomId}.png
 * - Formato: data URL (base64) de imagens PNG
 *
 * @limitations
 * - Depende da disponibilidade do localStorage
 * - Não implementa limpeza automática do storage
 * - Não valida espaço disponível no storage
 */
export const useImageCapture = () => {
  const [capturedImage, setCapturedImage] = useState<string | null>(null);

  /**
   * Salva os dados da imagem no localStorage
   *
   * Gera uma chave única aleatória e armazena os dados da imagem
   * no localStorage do navegador para persistência.
   *
   * @param {string} dataUrl - Dados da imagem em formato data URL
   */
  const saveToLocalStorage = useCallback((dataUrl: string) => {
    try {
      const randomId = Math.random().toString(36).substr(2, 9);
      const key = `image_${randomId}.png`;
      localStorage.setItem(key, dataUrl);
    } catch (error) {
      console.error('Erro ao salvar no localStorage:', error);
    }
  }, []);

  /**
   * Define os dados da imagem capturada no estado local
   *
   * Atualiza o estado do componente com os dados da imagem recém-capturada.
   *
   * @param {string} imageData - Dados da imagem em formato data URL
   */
  const setCapturedImageData = useCallback((imageData: string) => {
    setCapturedImage(imageData);
  }, []);

  /**
   * Limpa a imagem capturada do estado local
   *
   * Remove a referência da imagem capturada, liberando memória.
   */
  const clearCapturedImage = useCallback(() => {
    setCapturedImage(null);
  }, []);

  return {
    capturedImage,
    saveToLocalStorage,
    setCapturedImageData,
    clearCapturedImage,
  };
};