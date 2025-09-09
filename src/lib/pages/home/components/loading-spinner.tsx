import React from 'react';

interface LoadingSpinnerProps {
  message?: string;
}

/**
 * Componente de loading spinner com mensagem opcional
 *
 * Exibe um indicador visual de carregamento (spinner animado) acompanhado
 * de uma mensagem de texto. Usado durante operações assíncronas como
 * carregamento de modelos de IA ou inicialização de câmera.
 *
 * @component
 * @param {LoadingSpinnerProps} props - Propriedades do componente
 * @param {string} [props.message='Carregando...'] - Mensagem exibida abaixo do spinner
 *
 * @example
 * ```tsx
 * <LoadingSpinner message="Carregando modelos de detecção..." />
 * ```
 *
 * @styling
 * - Spinner: w-8 h-8 (32x32px), border-4, cores azul, rounded-full, animate-spin
 * - Layout: Flex column com items-center e gap-4
 * - Texto: text-gray-600 (cinza médio)
 *
 * @animation
 * - Spinner usa CSS animate-spin do Tailwind
 * - Animação contínua de rotação
 * - Borda superior azul escuro, outras bordas azul claro
 *
 * @accessibility
 * - Spinner fornece feedback visual de loading
 * - Mensagem de texto auxilia usuários com leitores de tela
 * - Contraste adequado para boa legibilidade
 *
 * @usage-patterns
 * - Carregamento inicial de modelos: "Carregando modelos..."
 * - Inicialização de câmera: "Inicializando câmera..."
 * - Processamento de dados: "Processando imagem..."
 */
export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  message = 'Carregando...'
}) => {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-500 rounded-full animate-spin" />
      <p className="text-gray-600">{message}</p>
    </div>
  );
};
