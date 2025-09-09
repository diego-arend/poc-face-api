import React from 'react';

interface AlertMessageProps {
  message: string;
}

/**
 * Componente para exibição de mensagens de alerta
 *
 * Renderiza uma mensagem de erro ou aviso em um container estilizado
 * com cores vermelhas para indicar problemas ou falhas no sistema.
 *
 * @component
 * @param {AlertMessageProps} props - Propriedades do componente
 * @param {string} props.message - Mensagem de alerta a ser exibida
 *
 * @example
 * ```tsx
 * <AlertMessage message="Erro ao acessar a câmera" />
 * ```
 *
 * @styling
 * - Background: bg-red-100 (fundo vermelho claro)
 * - Border: border-red-400 (borda vermelha)
 * - Text: text-red-700 (texto vermelho escuro)
 * - Padding: p-4 (16px de padding)
 * - Border radius: rounded-lg (bordas arredondadas grandes)
 *
 * @accessibility
 * - Contraste de cores adequado para leitores de tela
 * - Semântica adequada com cores indicando erro
 */
export const AlertMessage: React.FC<AlertMessageProps> = ({ message }) => {
  return (
    <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
      {message}
    </div>
  );
};
