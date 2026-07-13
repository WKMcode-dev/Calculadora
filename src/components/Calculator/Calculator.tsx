// src/components/Calculator/Calculator.tsx

import { useEffect } from "react";

import { useCalculator } from "../../hooks/useCalculator";
import { useTheme } from "../../hooks/useTheme";

import { Display } from "../Display/Display";
import { Keypad } from "../Keypad/Keypad";

import "./Calculator.css";

export function Calculator() {
  const {
    displayValue,
    operation,
    activeOperator,
    inputDigit,
    inputDecimal,
    chooseOperator,
    calculateResult,
    clearCalculator,
    inputPercentage,
    deleteLastDigit,
  } = useCalculator();

  const { isDarkTheme, toggleTheme } = useTheme();

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const { key } = event;

      if (/^\d$/.test(key)) {
        inputDigit(key);

        return;
      }

      if (key === "." || key === ",") {
        event.preventDefault();
        inputDecimal();

        return;
      }

      if (key === "+") {
        chooseOperator("+");

        return;
      }

      if (key === "-") {
        chooseOperator("-");

        return;
      }

      if (key === "*") {
        chooseOperator("×");

        return;
      }

      if (key === "/") {
        event.preventDefault();
        chooseOperator("÷");

        return;
      }

      if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculateResult();

        return;
      }

      if (key === "Backspace") {
        event.preventDefault();
        deleteLastDigit();

        return;
      }

      if (key === "Escape" || key === "Delete") {
        clearCalculator();

        return;
      }

      if (key === "%") {
        inputPercentage();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [
    calculateResult,
    chooseOperator,
    clearCalculator,
    deleteLastDigit,
    inputDecimal,
    inputDigit,
    inputPercentage,
  ]);

  return (
    <section className="calculator">
      <header className="calculator-header">
        <span className="calculator-title">Calculadora</span>

        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={isDarkTheme ? "Ativar modo claro" : "Ativar modo escuro"}
          title={isDarkTheme ? "Ativar modo claro" : "Ativar modo escuro"}
          aria-pressed={isDarkTheme}
        >
          <span aria-hidden="true">{isDarkTheme ? "☀️" : "🌙"}</span>
        </button>
      </header>

      <Display
        operation={operation.replaceAll(".", ",")}
        result={displayValue.replace(".", ",")}
      />

      <Keypad
        activeOperator={activeOperator}
        onDigit={inputDigit}
        onDecimal={inputDecimal}
        onOperator={chooseOperator}
        onCalculate={calculateResult}
        onClear={clearCalculator}
        onDelete={deleteLastDigit}
        onPercentage={inputPercentage}
      />
    </section>
  );
}
