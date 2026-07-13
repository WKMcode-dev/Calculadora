// src/hooks/useCalculator.ts

import { useCallback, useState } from "react";

export type Operator = "+" | "-" | "×" | "÷";

const MAX_DISPLAY_LENGTH = 15;

function calculate(
  firstValue: number,
  secondValue: number,
  operator: Operator,
) {
  switch (operator) {
    case "+":
      return firstValue + secondValue;

    case "-":
      return firstValue - secondValue;

    case "×":
      return firstValue * secondValue;

    case "÷":
      if (secondValue === 0) {
        throw new Error("Não é possível dividir por zero");
      }

      return firstValue / secondValue;
  }
}

function normalizeResult(value: number) {
  if (!Number.isFinite(value)) {
    return "Erro";
  }

  const roundedValue = Number(value.toFixed(10));

  return String(roundedValue);
}

export function useCalculator() {
  const [displayValue, setDisplayValue] = useState("0");
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<Operator | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);
  const [operation, setOperation] = useState("");

  const clearCalculator = useCallback(() => {
    setDisplayValue("0");
    setPreviousValue(null);
    setOperator(null);
    setWaitingForOperand(false);
    setOperation("");
  }, []);

  const inputDigit = useCallback(
    (digit: string) => {
      if (!/^\d$/.test(digit)) {
        return;
      }

      if (displayValue === "Erro") {
        setDisplayValue(digit);
        setPreviousValue(null);
        setOperator(null);
        setWaitingForOperand(false);
        setOperation("");

        return;
      }

      if (waitingForOperand) {
        setDisplayValue(digit);
        setWaitingForOperand(false);

        return;
      }

      setDisplayValue((currentValue) => {
        if (currentValue.length >= MAX_DISPLAY_LENGTH) {
          return currentValue;
        }

        return currentValue === "0"
          ? digit
          : `${currentValue}${digit}`;
      });
    },
    [displayValue, waitingForOperand],
  );

  const inputDecimal = useCallback(() => {
    if (displayValue === "Erro") {
      setDisplayValue("0.");
      setPreviousValue(null);
      setOperator(null);
      setWaitingForOperand(false);
      setOperation("");

      return;
    }

    if (waitingForOperand) {
      setDisplayValue("0.");
      setWaitingForOperand(false);

      return;
    }

    setDisplayValue((currentValue) => {
      if (
        currentValue.includes(".") ||
        currentValue.length >= MAX_DISPLAY_LENGTH
      ) {
        return currentValue;
      }

      return `${currentValue}.`;
    });
  }, [displayValue, waitingForOperand]);

  const chooseOperator = useCallback(
    (nextOperator: Operator) => {
      if (displayValue === "Erro") {
        clearCalculator();

        return;
      }

      const currentValue = Number(displayValue);

      if (
        operator &&
        previousValue !== null &&
        !waitingForOperand
      ) {
        try {
          const result = calculate(
            previousValue,
            currentValue,
            operator,
          );

          const normalizedResult = normalizeResult(result);

          setDisplayValue(normalizedResult);
          setPreviousValue(result);
          setOperation(
            `${normalizedResult} ${nextOperator}`,
          );
        } catch {
          setDisplayValue("Erro");
          setOperation("Não é possível dividir por zero");
          setPreviousValue(null);
          setOperator(null);
          setWaitingForOperand(true);

          return;
        }
      } else if (previousValue === null) {
        setPreviousValue(currentValue);
        setOperation(`${displayValue} ${nextOperator}`);
      } else {
        setOperation(
          `${normalizeResult(previousValue)} ${nextOperator}`,
        );
      }

      setOperator(nextOperator);
      setWaitingForOperand(true);
    },
    [
      clearCalculator,
      displayValue,
      operator,
      previousValue,
      waitingForOperand,
    ],
  );

  const calculateResult = useCallback(() => {
    if (
      operator === null ||
      previousValue === null ||
      displayValue === "Erro" ||
      waitingForOperand
    ) {
      return;
    }

    const currentValue = Number(displayValue);

    try {
      const result = calculate(
        previousValue,
        currentValue,
        operator,
      );

      setOperation(
        `${normalizeResult(previousValue)} ${operator} ${displayValue} =`,
      );

      setDisplayValue(normalizeResult(result));
      setPreviousValue(null);
      setOperator(null);
      setWaitingForOperand(true);
    } catch {
      setDisplayValue("Erro");
      setOperation("Não é possível dividir por zero");
      setPreviousValue(null);
      setOperator(null);
      setWaitingForOperand(true);
    }
  }, [
    displayValue,
    operator,
    previousValue,
    waitingForOperand,
  ]);

  const toggleSign = useCallback(() => {
    if (
      displayValue === "0" ||
      displayValue === "Erro"
    ) {
      return;
    }

    setDisplayValue((currentValue) =>
      currentValue.startsWith("-")
        ? currentValue.slice(1)
        : `-${currentValue}`,
    );
  }, [displayValue]);

  const inputPercentage = useCallback(() => {
    if (displayValue === "Erro") {
      return;
    }

    const percentageValue = Number(displayValue) / 100;

    setDisplayValue(normalizeResult(percentageValue));
    setWaitingForOperand(false);
  }, [displayValue]);

  const deleteLastDigit = useCallback(() => {
    if (
      waitingForOperand ||
      displayValue === "Erro"
    ) {
      return;
    }

    setDisplayValue((currentValue) => {
      if (
        currentValue.length === 1 ||
        (currentValue.startsWith("-") &&
          currentValue.length === 2)
      ) {
        return "0";
      }

      return currentValue.slice(0, -1);
    });
  }, [displayValue, waitingForOperand]);

  return {
    displayValue,
    operation,
    activeOperator: operator,
    inputDigit,
    inputDecimal,
    chooseOperator,
    calculateResult,
    clearCalculator,
    toggleSign,
    inputPercentage,
    deleteLastDigit,
  };
}