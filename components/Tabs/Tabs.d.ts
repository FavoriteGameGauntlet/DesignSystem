import * as React from 'react';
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
