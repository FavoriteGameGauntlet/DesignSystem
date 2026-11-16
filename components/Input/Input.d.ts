import * as React from 'react';
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  /** Error message; turns the border red */
  error?: string;
  /** Leading Lucide icon */
  icon?: string;
}
export declare function Input(props: InputProps): JSX.Element;
