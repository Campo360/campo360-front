import { NativeStackNavigationProp } from "@react-navigation/native-stack"
import { RootStackParamList } from "@/components/tabBar/types/tabBarTypes"
import { RouteProp } from "@react-navigation/native"

export interface LoginFormData {
  email: string;
  password: string;
}

export interface ForgotPasswordFormData {
  email: string;
}

export interface FarmLocationFormData {
  city: string;
  state: string;
  latitude: number;
  longitude: number;
}

export interface RegisterFormData {
  full_name: string;
  email: string;
  password: string;
  confirm_password: string;
  profile_type: number | null;
}

export interface ResetPasswordFormData {
  password: string;
  confirm_password: string;
}

export type EmailSentNav = NativeStackNavigationProp<RootStackParamList>;
export type ForgotNav = NativeStackNavigationProp<RootStackParamList>;
export type FarmNav = NativeStackNavigationProp<RootStackParamList>;
export type RegisterNav = NativeStackNavigationProp<RootStackParamList>;
export type ResetPasswordNav = NativeStackNavigationProp<RootStackParamList>;
export type AuthNav = NativeStackNavigationProp<RootStackParamList>;

export type ResetPasswordRoute = RouteProp<RootStackParamList, 'ResetPassword'>;

export type RegisterPayload = Omit<RegisterFormData, 'confirm_password'>;

export interface ResetPasswordPayload {
  token: string;
  password: string;
}