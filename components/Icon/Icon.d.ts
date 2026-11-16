import * as React from 'react';
export interface IconProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Lucide icon name, kebab-case (e.g. "map", "trophy", "gamepad-2") */
  name: string;
  size?: number;
  /** CSS color; defaults to currentColor */
  color?: string;
}
export declare function Icon(props: IconProps): JSX.Element;
