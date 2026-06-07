import { ImageBackground, View } from 'react-native'
import { HeroImageCardProps } from '../types/globalTypes'
import { styles } from './styles'

export function HeroImageCard({
  source,
  children,
  height = 192,
  overlay = false,
  gap = 4,
  style
}: HeroImageCardProps) {
  return (
    <ImageBackground
      source={source}
      style={[styles.card, { height }, style]}
      imageStyle={styles.image}
      resizeMode="cover"
    >
      {overlay ? (
        <View style={[styles.overlayContainer, { gap }]}>{children}</View>
      ) : (
        <View style={[styles.contentContainer, { gap }]}>{children}</View>
      )}
    </ImageBackground>
  );
}