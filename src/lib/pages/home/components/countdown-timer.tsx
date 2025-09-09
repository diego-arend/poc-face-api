import React from 'react';

interface CountdownTimerProps {
  isCounting: boolean;
  countdown: number;
}

/**
 * Componente para exibição do contador regressivo durante validação facial
 *
 * Mostra uma mensagem com o tempo restante para o usuário manter o rosto
 * imóvel durante o processo de validação. Só é renderizado quando a
 * validação está em andamento.
 *
 * @component
 * @param {CountdownTimerProps} props - Propriedades do componente
 * @param {boolean} props.isCounting - Indica se o countdown está ativo
 * @param {number} props.countdown - Valor atual do contador em segundos
 *
 * @example
 * ```tsx
 * <CountdownTimer isCounting={true} countdown={3} />
 * // Renderiza: "Aguarde imóvel por 3 segundos com o rosto no template."
 * ```
 *
 * @styling
 * - Background: bg-black (fundo preto)
 * - Text: text-white (texto branco)
 * - Padding: p-4 (16px de padding)
 * - Font: font-medium (peso médio da fonte)
 * - Border radius: rounded-lg (bordas arredondadas grandes)
 *
 * @conditional-rendering
 * - Só renderiza quando isCounting é true
 * - Retorna null quando inativo para não ocupar espaço no layout
 *
 * @ux-considerations
 * - Instruções claras para o usuário manter a posição
 * - Contraste alto para boa legibilidade
 * - Mensagem contextual sobre o processo de validação
 */
export const CountdownTimer: React.FC<CountdownTimerProps> = ({
  isCounting,
  countdown,
}) => {
  if (!isCounting) return null;

  return (
    <div className="p-4 bg-black text-white rounded-lg font-medium">
      Aguarde imóvel por {countdown} segundos com o rosto no template.
    </div>
  );
};