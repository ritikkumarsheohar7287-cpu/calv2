export interface HistoryItem {
  id: string;
  expression: string;
  result: string;
  timestamp: number;
}

export interface MemoryState {
  value: number;
  hasValue: boolean;
}

export type ButtonType = 'number' | 'operator' | 'function' | 'special' | 'clear';

export interface CalculatorButton {
  label: string;
  value: string;
  type: ButtonType;
  span?: number;
  color?: string;
}
