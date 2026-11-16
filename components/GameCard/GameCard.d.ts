import * as React from 'react';
/**
 * A game in someone's gauntlet list.
 * @startingPoint section="Game" subtitle="Game card with status & progress" viewport="700x380"
 */
export interface GameCardProps {
  title: string;
  platform?: string;
  /** Cover image URL; striped placeholder if omitted */
  cover?: string;
  status?: 'backlog' | 'playing' | 'done' | 'dropped';
  /** 0–100 */
  progress?: number;
  hours?: number;
  player?: string;
  playerColor?: string;
  /** Territories awarded on completion */
  reward?: number;
  onClick?: () => void;
  style?: React.CSSProperties;
}
export declare function GameCard(props: GameCardProps): JSX.Element;
