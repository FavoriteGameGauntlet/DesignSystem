import * as React from 'react';
export interface StatTileProps {
  label: string;
  value: React.ReactNode;
  /** Small amber unit after the value (e.g. "/37", "ч") */
  suffix?: string;
  icon?: string;
  /** "+2" / "-1" change indicator */
  delta?: string;
  /** Navy fill */
  inverse?: boolean;
  style?: React.CSSProperties;
}
export declare function StatTile(props: StatTileProps): JSX.Element;
