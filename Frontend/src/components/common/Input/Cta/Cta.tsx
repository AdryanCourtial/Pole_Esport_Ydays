import React from "react";
import './Cta.css'

type CtaVariant = "primary" | "secondary" | "tertiary";
type CtaState = "default" | "loading";

export interface CTAProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: CtaVariant;
  state?: CtaState;
  fullWidth?: boolean;
  leftSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;
}

export const CTA = React.forwardRef<HTMLButtonElement, CTAProps>(
  (
    {
      variant = "primary",
      state = "default",
      fullWidth = false,
      leftSlot,
      rightSlot,
      disabled,
      className,
      children,
      type = "button",
      ...props
    },
    ref
  ) => {
    const isLoading = state === "loading";
    const isDisabled = disabled || isLoading;

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        className={[
          "cta",
          `cta--${variant}`,
          fullWidth ? "cta--full" : "",
          isLoading ? "cta--loading" : "",
          isDisabled ? "cta--disabled" : "",
          className ?? "",
        ]
          .filter(Boolean)
          .join(" ")}
        {...props}
      >
        {leftSlot && <span className="cta__slot cta__slot--left">{leftSlot}</span>}

        <span className="cta__content">
          {isLoading && <span className="cta__spinner" aria-hidden="true" />}
          <span className="cta__text">{children}</span>
        </span>

        {rightSlot && (
          <span className="cta__slot cta__slot--right">{rightSlot}</span>
        )}
      </button>
    );
  }
);

CTA.displayName = "CTA";