import { ReactNode } from 'react';

interface FormFieldProps {
  /* The input's id; its error is `${id}-error`, for the input's aria-describedby */
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
}

export { INPUT_CLASS, SELECT_CLASS } from './formStyles';

/* A label, its input and the input's error message */
export const FormField = ({ id, label, optional, error, className, children }: FormFieldProps) => (
  <div className={className}>
    <label
      htmlFor={id}
      className="mb-2 flex items-baseline justify-between gap-3 text-sm font-medium">
      {label}
      {optional && <span className="text-xs font-normal text-subtle">Optional</span>}
    </label>
    {children}
    {error && (
      <p id={`${id}-error`} className="mt-2 text-sm text-danger">
        {error}
      </p>
    )}
  </div>
);
