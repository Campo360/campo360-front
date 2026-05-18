export interface ProfileOption {
  label: string;
  value: number;
}

export interface ProfileSelectorProps {
  value: number | null;
  onChange: (value: number) => void;
  error?: string;
}
