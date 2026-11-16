import * as React from 'react';
/**
 * Primary action button. Uppercase Exo 2 label.
 * @startingPoint section="Core" subtitle="Buttons in all variants" viewport="700x260"
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary = amber CTA (one per view); secondary = navy; outline/ghost = low emphasis */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  /** Lucide icon name before label */
  icon?: string;
  /** Lucide icon name after label */
  iconRight?: string;
  fullWidth?: boolean;
  children?: React.ReactNode;
}
export declare function Button(props: ButtonProps): JSX.Element;
