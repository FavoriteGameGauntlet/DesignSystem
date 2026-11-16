import * as React from 'react';
export interface DialogProps {
  open?: boolean;
  title?: React.ReactNode;
  children?: React.ReactNode;
  /** Footer buttons, right-aligned on a sunken strip */
  actions?: React.ReactNode;
  onClose?: () => void;
  width?: number;
  /** Render without the fixed overlay (for previews) */
  inline?: boolean;
  style?: React.CSSProperties;
}
export declare function Dialog(props: DialogProps): JSX.Element | null;
