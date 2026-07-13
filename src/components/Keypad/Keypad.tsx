// src/components/Keypad/Keypad.tsx

import type { Operator } from "../../hooks/useCalculator";

import { CalculatorButton } from "../CalculatorButton/CalculatorButton";

import "./Keypad.css";

type KeypadProps = {
  activeOperator: Operator | null;
  onDigit: (digit: string) => void;
  onDecimal: () => void;
  onOperator: (operator: Operator) => void;
  onCalculate: () => void;
  onClear: () => void;
  onDelete: () => void;
  onPercentage: () => void;
};

export function Keypad({
  activeOperator,
  onDigit,
  onDecimal,
  onOperator,
  onCalculate,
  onClear,
  onDelete,
  onPercentage,
}: KeypadProps) {
  return (
    <div className="keypad">
      <CalculatorButton
        variant="action"
        onClick={onClear}
        aria-label="Limpar calculadora"
        title="Limpar calculadora"
      >
        AC
      </CalculatorButton>

      <CalculatorButton
        variant="action"
        onClick={onDelete}
        aria-label="Apagar último dígito"
        title="Apagar último dígito"
      >
        ⌫
      </CalculatorButton>

      <CalculatorButton
        variant="action"
        onClick={onPercentage}
        aria-label="Porcentagem"
      >
        %
      </CalculatorButton>

      <CalculatorButton
        variant="operator"
        className={
          activeOperator === "÷"
            ? "calculator-button--active"
            : ""
        }
        onClick={() => onOperator("÷")}
        aria-pressed={activeOperator === "÷"}
        aria-label="Dividir"
      >
        ÷
      </CalculatorButton>

      <CalculatorButton onClick={() => onDigit("7")}>
        7
      </CalculatorButton>

      <CalculatorButton onClick={() => onDigit("8")}>
        8
      </CalculatorButton>

      <CalculatorButton onClick={() => onDigit("9")}>
        9
      </CalculatorButton>

      <CalculatorButton
        variant="operator"
        className={
          activeOperator === "×"
            ? "calculator-button--active"
            : ""
        }
        onClick={() => onOperator("×")}
        aria-pressed={activeOperator === "×"}
        aria-label="Multiplicar"
      >
        ×
      </CalculatorButton>

      <CalculatorButton onClick={() => onDigit("4")}>
        4
      </CalculatorButton>

      <CalculatorButton onClick={() => onDigit("5")}>
        5
      </CalculatorButton>

      <CalculatorButton onClick={() => onDigit("6")}>
        6
      </CalculatorButton>

      <CalculatorButton
        variant="operator"
        className={
          activeOperator === "-"
            ? "calculator-button--active"
            : ""
        }
        onClick={() => onOperator("-")}
        aria-pressed={activeOperator === "-"}
        aria-label="Subtrair"
      >
        −
      </CalculatorButton>

      <CalculatorButton onClick={() => onDigit("1")}>
        1
      </CalculatorButton>

      <CalculatorButton onClick={() => onDigit("2")}>
        2
      </CalculatorButton>

      <CalculatorButton onClick={() => onDigit("3")}>
        3
      </CalculatorButton>

      <CalculatorButton
        variant="operator"
        className={
          activeOperator === "+"
            ? "calculator-button--active"
            : ""
        }
        onClick={() => onOperator("+")}
        aria-pressed={activeOperator === "+"}
        aria-label="Somar"
      >
        +
      </CalculatorButton>

      <CalculatorButton
        span={2}
        onClick={() => onDigit("0")}
      >
        0
      </CalculatorButton>

      <CalculatorButton
        onClick={onDecimal}
        aria-label="Separador decimal"
      >
        ,
      </CalculatorButton>

      <CalculatorButton
        variant="equals"
        onClick={onCalculate}
        aria-label="Calcular resultado"
      >
        =
      </CalculatorButton>
    </div>
  );
}