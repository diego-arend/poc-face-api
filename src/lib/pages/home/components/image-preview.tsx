import React from 'react';

interface ImagePreviewProps {
  imageSrc: string;
  onConfirm: () => void;
  onCancel: () => void;
}

/**
 * Componente para preview e confirmação de imagem capturada
 *
 * Exibe a imagem capturada durante o processo de validação facial e
 * fornece botões para o usuário confirmar ou cancelar a operação.
 * Usado após uma validação facial bem-sucedida.
 *
 * @component
 * @param {ImagePreviewProps} props - Propriedades do componente
 * @param {string} props.imageSrc - URL da imagem capturada (data URL)
 * @param {() => void} props.onConfirm - Callback chamado ao confirmar a imagem
 * @param {() => void} props.onCancel - Callback chamado ao cancelar a operação
 *
 * @example
 * ```tsx
 * <ImagePreview
 *   imageSrc="data:image/png;base64,..."
 *   onConfirm={() => saveImage()}
 *   onCancel={() => resetValidation()}
 * />
 * ```
 *
 * @styling
 * - Layout: Flex column com gap-4 entre elementos
 * - Imagem: max-w-sm (largura máxima), h-auto (altura automática), rounded-lg, shadow-lg
 * - Botões: px-6 py-3 padding, cores verde/vermelho, hover effects, rounded-lg, shadow-lg
 * - Container: flex gap-4 entre botões
 *
 * @responsiveness
 * - Imagem responsiva com max-width para diferentes telas
 * - Botões com padding adequado para toque em dispositivos móveis
 *
 * @accessibility
 * - Alt text na imagem para leitores de tela
 * - Botões com texto descritivo
 * - Contraste adequado para todas as cores
 * - Estados hover para feedback visual
 */
export const ImagePreview: React.FC<ImagePreviewProps> = ({
  imageSrc,
  onConfirm,
  onCancel,
}) => {
  return (
    <div className="flex flex-col items-center gap-4">
      <img
        src={imageSrc}
        alt="Imagem capturada"
        className="w-full max-w-sm h-auto rounded-lg shadow-lg"
      />
      <div className="flex gap-4">
        <button
          onClick={onConfirm}
          className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-medium rounded-lg shadow-lg transition-colors"
        >
          Salvar
        </button>
        <button
          onClick={onCancel}
          className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-medium rounded-lg shadow-lg transition-colors"
        >
          Cancelar
        </button>
      </div>
    </div>
  );
};
