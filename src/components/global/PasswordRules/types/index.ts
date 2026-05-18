export interface PasswordRulesProps {
  password?: string;
}

export interface Rule {
  label: string;
  test: (password: string) => boolean;
}
