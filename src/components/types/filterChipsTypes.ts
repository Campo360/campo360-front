import { Dispatch } from "react"

export type Chip = { key: string; label: string };

export type FilterChipsProps = {
  chips: Chip[];
  value: string;
  onChange: Dispatch<React.SetStateAction<any>>;
  label?: string;
  scrollable?: boolean;
};

export type PeriodFilter = 'all' | 'month' | '3months' | 'year';