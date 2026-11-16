import * as React from 'react';

// Badge
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: 'neutral' | 'accent' | 'navy' | 'success' | 'danger' | 'info';
  /** Leading status dot */
  dot?: boolean;
  children?: React.ReactNode;
}
export declare function Badge(props: BadgeProps): JSX.Element;

// Button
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

// Card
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

// Icon
export interface IconProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Lucide icon name, kebab-case (e.g. "map", "trophy", "gamepad-2") */
  name: string;
  size?: number;
  /** CSS color; defaults to currentColor */
  color?: string;
}
export declare function Icon(props: IconProps): JSX.Element;

// IconButton
export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Lucide icon name */
  icon: string;
  /** Accessible label (also tooltip title) */
  label: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'ghost' | 'outline' | 'primary' | 'secondary';
}
export declare function IconButton(props: IconButtonProps): JSX.Element;

// Tag
export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Filled navy when selected (filter chips) */
  selected?: boolean;
  onRemove?: () => void;
  children?: React.ReactNode;
}
export declare function Tag(props: TagProps): JSX.Element;

// Dialog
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

// ProgressBar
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

// Toast
export interface ToastProps {
  /** capture = territory taken (amber flag) */
  tone?: 'info' | 'success' | 'danger' | 'capture';
  title?: React.ReactNode;
  children?: React.ReactNode;
  onClose?: () => void;
  style?: React.CSSProperties;
}
export declare function Toast(props: ToastProps): JSX.Element;

// Tooltip
export interface TooltipProps {
  content: React.ReactNode;
  placement?: 'top' | 'bottom';
  children: React.ReactNode;
}
export declare function Tooltip(props: TooltipProps): JSX.Element;

// Checkbox
export interface CheckboxProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: React.ReactNode;
  disabled?: boolean;
  style?: React.CSSProperties;
}
export declare function Checkbox(props: CheckboxProps): JSX.Element;

// Input
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  /** Error message; turns the border red */
  error?: string;
  /** Leading Lucide icon */
  icon?: string;
}
export declare function Input(props: InputProps): JSX.Element;

// Radio
export interface RadioProps {
  checked?: boolean;
  onChange?: (value: string) => void;
  label?: React.ReactNode;
  name?: string;
  value: string;
  disabled?: boolean;
  style?: React.CSSProperties;
}
export declare function Radio(props: RadioProps): JSX.Element;

// Select
export interface SelectOption { value: string; label: string }
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
  error?: string;
  options?: Array<string | SelectOption>;
  placeholder?: string;
}
export declare function Select(props: SelectProps): JSX.Element;

// Switch
export interface SwitchProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: React.ReactNode;
  disabled?: boolean;
  style?: React.CSSProperties;
}
export declare function Switch(props: SwitchProps): JSX.Element;

// GameCard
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

// HexTile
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

// PlayerAvatar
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

// StatTile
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

// Tabs
export interface TabItem { value: string; label: React.ReactNode; count?: number }
export interface TabsProps {
  items: Array<string | TabItem>;
  value: string;
  onChange?: (value: string) => void;
  /** underline = amber bar under active (page sections); pill = segmented control */
  variant?: 'underline' | 'pill';
  style?: React.CSSProperties;
}
export declare function Tabs(props: TabsProps): JSX.Element;
