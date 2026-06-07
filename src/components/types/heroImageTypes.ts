import { ImageSourcePropType, ViewStyle } from "react-native"
import { ReactNode } from "react"

export type HeroImageCardProps = {
  source: ImageSourcePropType;
  children?: ReactNode;
  height?: number;
  overlay?: boolean;
  gap?: number;
  style?: ViewStyle;
};