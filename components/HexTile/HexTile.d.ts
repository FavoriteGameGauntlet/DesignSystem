import * as React from 'react';
export interface HexTileProps {
  /** Owner color (var(--player-N)); omit for neutral */
  color?: string;
  /** Width in px; height = width × 1.1547 (regular pointy-top hexagon) */
  size?: number;
  label?: React.ReactNode;
  selected?: boolean;
  /** Diagonal hatching = territory under dispute */
  contested?: boolean;
  onClick?: () => void;
  style?: React.CSSProperties;
}
export declare function HexTile(props: HexTileProps): JSX.Element;
