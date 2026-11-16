import * as React from 'react';
/**
 * Base surface container.
 * @startingPoint section="Core" subtitle="Card surfaces" viewport="700x260"
 */
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  padding?: number | string;
  /** Hover lift for clickable cards */
  interactive?: boolean;
  /** Short top "bar" (from the G mark). true = amber, or pass a CSS color (e.g. var(--player-2)) */
  accent?: boolean | string;
  elevated?: boolean;
  children?: React.ReactNode;
}
export declare function Card(props: CardProps): JSX.Element;
