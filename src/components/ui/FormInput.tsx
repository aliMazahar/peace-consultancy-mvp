import React, { InputHTMLAttributes } from 'react';

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
}

export const FormInput: React.FC<FormInputProps> = ({
  label,
  error,
  helperText,
  fullWidth = true,
  id,
  ...props
}) => {
  const inputId = id || `input-${label.replace(/\s+/g, '-').toLowerCase()}`;
  const errorId = error ? `${inputId}-error` : undefined;
  const helperTextId = helperText ? `${inputId}-helper` : undefined;

  return (
    <div className={fullWidth ? 'w-full' : 'inline-block'}>
      <label htmlFor={inputId} className="block text-sm font-semibold text-gray-700 mb-2">
        {label}
        {props.required && <span className="text-red-500 ml-1" aria-hidden="true">*</span>}
      </label>
      <input
        id={inputId}
        className={`w-full px-4 py-3 rounded-lg border-2 transition focus:outline-none ${
          error
            ? 'border-red-500 bg-red-50 focus:ring-2 focus:ring-red-500'
            : 'border-blue-300 bg-white focus:ring-2 focus:ring-blue-500'
        }`}
        aria-invalid={!!error}
        aria-describedby={[errorId, helperTextId].filter(Boolean).join(' ')}
        {...props}
      />
      {error && (
        <p id={errorId} className="mt-1 text-sm text-red-600 font-medium">
          {error}
        </p>
      )}
      {helperText && !error && (
        <p id={helperTextId} className="mt-1 text-xs text-gray-500">
          {helperText}
        </p>
      )}
    </div>
  );
};
