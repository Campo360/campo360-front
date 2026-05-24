import type React from 'react';

export type ProfileType = 0 | 1 | 2;

export interface ScreenConfig {
  name: string;
  component: React.ComponentType<any>;
}

export type PermissionsMap = Record<ProfileType, string[]>;

export type RootStackParamList = {
  Authentication: undefined;
  Register: undefined;
  ForgotPassword: undefined;
  EmailSent: undefined;
  FarmLocation: undefined;
  ResetPassword: { token: string };
  Home: undefined;
  RegistrarCultura: undefined;
};
