
import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightElement?: React.ReactNode;
}

export default function Input({
  label,
  error,
  leftIcon,
  rightElement,
  className = "",
  id,
  ...props
}: InputProps) {
  const inputId = id || props.name;

  return (
    <div className="pm-input-group">
      {label && (
        <label htmlFor={inputId} className="pm-label">
          {label}
        </label>
      )}

      <div className={`pm-input-wrapper ${error ? "pm-input-error" : ""}`}>
        {leftIcon && (
          <span className="pm-input-left-icon">{leftIcon}</span>
        )}

        <input
          id={inputId}
          className={`pm-input ${leftIcon ? "has-left-icon" : ""} ${className}`}
          {...props}
        />

        {rightElement && (
          <span className="pm-input-right-element">
            {rightElement}
          </span>
        )}
      </div>

      {error && <p className="pm-error-text">{error}</p>}
    </div>
  );
}
