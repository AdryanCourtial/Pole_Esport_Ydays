import React from "react";
import "./TextInput.css";

type InputState = "default" | "error" | "success" | "warning";

export interface TextInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  hint?: string;
  error?: string; // si fourni => état error auto
  state?: InputState; // optionnel si tu veux forcer un état
  leftSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;
  fullWidth?: boolean;
  containerClassName?: string;
  value: any;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const TextInput = React.forwardRef<HTMLInputElement, TextInputProps>(
  (
    {
      label,
      hint,
      error,
      state = "default",
      leftSlot,
      rightSlot,
      fullWidth = true,
      className,
      containerClassName,
      id,
      name,
      value,
      onChange,
      disabled,
      ...props
    },
    ref
  ) => {
    const inputId = id ?? name ?? undefined;
    const effectiveState: InputState = error ? "error" : state;

    return (
      <div
        className={[
          "ti",
          fullWidth ? "ti--full" : "",
          disabled ? "ti--disabled" : "",
          containerClassName ?? "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {label && (
          <label className="ti__label" htmlFor={inputId}>
            {label}
          </label>
        )}

        <div className={["ti__field", `ti__field--${effectiveState}`].join(" ")}>
          {leftSlot && <div className="ti__slot ti__slot--left">{leftSlot}</div>}

          <input
            ref={ref}
            id={inputId}
            name={name}
            disabled={disabled}
            value={value}
            onChange={onChange}
            className={["ti__input", className ?? ""].filter(Boolean).join(" ")}
            aria-invalid={effectiveState === "error" ? true : undefined}
            aria-describedby={
              inputId ? `${inputId}__hint ${inputId}__error`.trim() : undefined
            }
            {...props}
          />

          {rightSlot && (
            <div className="ti__slot ti__slot--right">{rightSlot}</div>
          )}
        </div>

        {error ? (
          <div className="ti__msg ti__msg--error" id={inputId ? `${inputId}__error` : undefined}>
            {error}
          </div>
        ) : hint ? (
          <div className="ti__msg" id={inputId ? `${inputId}__hint` : undefined}>
            {hint}
          </div>
        ) : null}
      </div>
    );
  }
);

TextInput.displayName = "TextInput";