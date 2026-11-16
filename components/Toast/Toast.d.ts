import * as React from 'react';
export interface ToastProps {
  /** capture = territory taken (amber flag) */
  tone?: 'info' | 'success' | 'danger' | 'capture';
  title?: React.ReactNode;
  children?: React.ReactNode;
  onClose?: () => void;
  style?: React.CSSProperties;
}
export declare function Toast(props: ToastProps): JSX.Element;
