import * as React from 'react';
export interface ProgressBarProps {
  value?: number;
  max?: number;
  /** Fill color; use a --player-N token for per-player progress */
  color?: string;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  showValue?: boolean;
  style?: React.CSSProperties;
}
export declare function ProgressBar(props: ProgressBarProps): JSX.Element;
