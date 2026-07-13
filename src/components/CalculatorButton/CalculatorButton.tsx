// src/components/CalculatorButton/CalculatorButton.tsx

import type { ButtonHTMLAttributes, ReactNode } from "react";

import "./CalculatorButton.css";

type CalculatorButtonVariant =
  | "number"
  | "operator"
  | "action"
  | "equals";

type CalculatorButtonProps =
  ButtonHTMLAttributes<HTMLButtonElement> & {
    children: ReactNode;
    variant?: CalculatorButtonVariant;
    span?: 2;
  };

export function CalculatorButton({
  children,
  variant = "number",
  span,
  className = "",
  ...props
}: CalculatorButtonProps) {
  const buttonClasses = [
    "calculator-button",
    `calculator-button--${variant}`,
    span === 2 ? "calculator-button--span-2" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type="button"
      className={buttonClasses}
      {...props}
    >
      {children}
    </button>
  );
}