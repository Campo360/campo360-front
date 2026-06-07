import { View, Text } from 'react-native'
import { useClima } from '@/pages/clima/hooks/useClima'
import { styles } from './styles'
import PecMonitoringIcon from '@icons/pec-monitoring.svg'

export function IndicadoresClima() {
  const { data } = useClima();
  if (!data) return null;

  const humidity = data.current.humidity;
  const temperature = data.current.temperature;
  const humidityPct = Math.min(100, Math.max(0, humidity));
  const tempPct = Math.min(100, Math.max(0, (temperature / 45) * 100));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Indicadores de Clima</Text>
        <PecMonitoringIcon width={22} height={22} color="#1E5631" />
      </View>

      <View style={styles.indicator}>
        <View style={styles.indicatorLabelRow}>
          <Text style={styles.indicatorLabel}>Umidade do Ar</Text>
          <Text style={styles.indicatorValue}>{humidity}%</Text>
        </View>
        <View style={styles.barTrack}>
          <View style={[styles.barFill, { width: `${humidityPct}%`, backgroundColor: '#1E5631' }]} />
        </View>
      </View>

      <View style={styles.indicator}>
        <View style={styles.indicatorLabelRow}>
          <Text style={styles.indicatorLabel}>Temperatura</Text>
          <Text style={styles.indicatorValue}>{temperature}°C</Text>
        </View>
        <View style={styles.barTrack}>
          <View style={[styles.barFill, { width: `${tempPct}%`, backgroundColor: '#773844' }]} />
        </View>
      </View>
    </View>
  );
}
