// src/components/Display/Display.tsx

import "./Display.css";

type DisplayProps = {
  operation: string;
  result: string;
};

export function Display({
  operation,
  result,
}: DisplayProps) {
  return (
    <div
      className="display"
      aria-live="polite"
      aria-label={`Operação: ${operation}. Resultado: ${result}`}
    >
      <span className="display-operation">
        {operation || "0"}
      </span>

      <strong className="display-result">
        {result || "0"}
      </strong>
    </div>
  );
}