import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
  RefreshControl,
} from 'react-native'
import { getAlert, weatherCircleBg, weatherIconColor } from '@/utils/general'
import { useContext, useState, useCallback } from 'react'
import { dayOfWeek, weatherCondition } from '@/utils/formatters'
import { WeatherIconProps } from './types/climaTypes'
import { useFocusEffect } from '@react-navigation/native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { AuthContext } from '../../context/AuthContext/AuthContext'
import { BrandHeader } from '../../components/brandHeader'
import { PageHeader } from '../../components/pageHeader'
import { readPref } from '@/hooks/usePreferences'
import { StatusBar } from 'expo-status-bar'
import { useRefresh } from '@/hooks/useRefresh'
import { useClima } from './hooks/useClima'
import { styles } from './styles'
import NavPartyCloudyDayIcon from '@icons/nav-party-cloudy-day.svg'
import ClimaThunderstormIcon from '@icons/clima-thunderstorm.svg'
import GlobalLocationOnIcon from '@icons/global-location-on.svg'
import GlobalErrorIcon from '@icons/global-error.svg'
import ClimaCloudyIcon from '@icons/clima-cloudy.svg'
import ClimaSunnyIcon from '@icons/clima-sunny.svg'
import ClimaFoggyIcon from '@icons/clima-foggy.svg'
import ClimaRainyIcon from '@icons/clima-rainy.svg'
import ClimaSnowy from '@icons/clima-snowy.svg'

function WeatherIcon({ code, size = 24, color }: WeatherIconProps) {
  const props = { width: size, height: size, color };
  if (code === 0) return <ClimaSunnyIcon {...props} />;
  if (code <= 2) return <NavPartyCloudyDayIcon {...props} />;
  if (code === 3) return <ClimaCloudyIcon {...props} />;
  if (code <= 48) return <ClimaFoggyIcon {...props} />;
  if (code <= 82) return <ClimaRainyIcon {...props} />;
  if (code <= 86) return <ClimaSnowy {...props} />;
  return <ClimaThunderstormIcon {...props} />;
}

export function Clima() {
  const { auth } = useContext(AuthContext);
  const { data, isLoading, isError } = useClima();
  const { refreshing, onRefresh } = useRefresh();
  const [showAlert, setShowAlert] = useState(true);

  useFocusEffect(useCallback(() => {
    readPref('alertasClimaticos').then(setShowAlert);
  }, []));

  const city = auth?.user?.city;
  const hasLocation = !!auth?.user?.latitude && !!auth?.user?.longitude;
  const alert = data ? getAlert(data.daily) : null;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar style="dark" />
      <BrandHeader />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#1E5631']} tintColor="#1E5631" />}>
        <PageHeader
          title="Clima e Alertas"
          subtitle="Condições climáticas em tempo real para sua fazenda."
        />

        {!hasLocation && (
          <View style={styles.noLocationContainer}>
            <GlobalLocationOnIcon width={32} height={32} color="#9E9E8D" />
            <Text style={styles.noLocationText}>
              Defina a localização da sua fazenda para visualizar as condições climáticas.
            </Text>
          </View>
        )}

        {hasLocation && isLoading && (
          <View style={styles.centered}>
            <ActivityIndicator color="#1E5631" size="large" />
          </View>
        )}

        {hasLocation && isError && (
          <Text style={styles.errorText}>
            Não foi possível carregar os dados climáticos. Verifique sua conexão e tente novamente.
          </Text>
        )}

        {hasLocation && data && (
          <>
            <View style={styles.mainCard}>
              <View style={styles.mainCardTopRow}>
                <View style={styles.locationRow}>
                  <GlobalLocationOnIcon width={14} height={14} color="rgba(255,255,255,0.7)" />
                  <Text style={styles.locationText}>{city ?? 'Sua fazenda'}</Text>
                </View>
                <View style={styles.weatherIconBox}>
                  <WeatherIcon code={data.current.weatherCode} size={32} color="#FFFFFF" />
                </View>
              </View>

              <Text style={styles.mainTemp}>{data.current.temperature}°C</Text>
              <Text style={styles.mainCondition}>
                {weatherCondition(data.current.weatherCode)}
              </Text>

              <View style={styles.mainCardDivider} />

              <View style={styles.metricsRow}>
                <View style={styles.metricCol}>
                  <Text style={styles.metricLabel}>HUMIDADE</Text>
                  <Text style={styles.metricValue}>{data.current.humidity}%</Text>
                </View>
                <View style={styles.metricSep} />
                <View style={styles.metricCol}>
                  <Text style={styles.metricLabel}>VENTO</Text>
                  <Text style={styles.metricValue}>{data.current.windSpeed}km/h</Text>
                </View>
                <View style={styles.metricSep} />
                <View style={styles.metricCol}>
                  <Text style={styles.metricLabel}>PRECIPITAÇÃO</Text>
                  <Text style={styles.metricValue}>{data.current.precipitation}mm</Text>
                </View>
              </View>
            </View>

            {alert && showAlert && (
              <View style={styles.alertCard}>
                <View style={styles.alertIconBox}>
                  <GlobalErrorIcon width={20} height={20} color="#F9C80E" />
                </View>
                <Text style={styles.alertText}>{alert}</Text>
              </View>
            )}

            <View style={styles.forecastSection}>
              <View style={styles.forecastHeader}>
                <Text style={styles.forecastTitle}>Previsão dos próximos dias</Text>
                <View style={styles.forecastBadge}>
                  <Text style={styles.forecastBadgeText}>7 DIAS</Text>
                </View>
              </View>

              {data.daily.map((day) => (
                <View key={day.date} style={styles.forecastRow}>
                  <Text style={styles.forecastDay}>{dayOfWeek(day.date)}</Text>
                  <View
                    style={[
                      styles.forecastIconCircle,
                      { backgroundColor: weatherCircleBg(day.weatherCode) },
                    ]}
                  >
                    <WeatherIcon
                      code={day.weatherCode}
                      size={20}
                      color={weatherIconColor(day.weatherCode)}
                    />
                  </View>
                  <View style={styles.forecastSpacer} />
                  <View style={styles.forecastTemps}>
                    <Text style={styles.forecastTempMax}>{day.maxTemp}°</Text>
                    <Text style={styles.forecastTempMin}>{day.minTemp}°</Text>
                  </View>
                </View>
              ))}
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}