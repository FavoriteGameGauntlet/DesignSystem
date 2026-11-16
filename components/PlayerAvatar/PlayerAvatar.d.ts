import * as React from 'react';
export interface PlayerAvatarProps {
  name?: string;
  /** Player color token, e.g. var(--player-3) */
  color?: string;
  /** Width in px; height is width × 1.1 (hexagon) */
  size?: number;
  src?: string;
  /** Colored hex ring around a photo/initials */
  ring?: boolean;
  style?: React.CSSProperties;
}
export declare function PlayerAvatar(props: PlayerAvatarProps): JSX.Element;
