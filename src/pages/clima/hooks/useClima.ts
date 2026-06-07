import type { WeatherData } from '../types/climaTypes'
import { AuthContext } from '../../../context/AuthContext/AuthContext'
import { useContext } from 'react'
import { useQuery } from '@tanstack/react-query'

async function fetchWeather(lat: number, lon: number): Promise<WeatherData> {
  const url =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${lat}&longitude=${lon}` +
    `&current=temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation,weather_code` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum` +
    `&timezone=America%2FSao_Paulo&forecast_days=8`;

  const res = await fetch(url);
  if (!res.ok) throw new Error('Falha ao buscar dados climáticos');
  const data = await res.json();

  return {
    current: {
      temperature: Math.round(data.current.temperature_2m),
      humidity: data.current.relative_humidity_2m,
      windSpeed: Math.round(data.current.wind_speed_10m),
      precipitation: Math.round(data.current.precipitation * 10) / 10,
      weatherCode: data.current.weather_code,
    },
    daily: (data.daily.time as string[])
      .map((date, i) => ({
        date,
        weatherCode: data.daily.weather_code[i] as number,
        maxTemp: Math.round(data.daily.temperature_2m_max[i] as number),
        minTemp: Math.round(data.daily.temperature_2m_min[i] as number),
        precipitationSum: (data.daily.precipitation_sum[i] as number) ?? 0,
      }))
      .slice(1),
  };
}

export function useClima() {
  const { auth } = useContext(AuthContext);
  const lat = auth?.user?.latitude;
  const lon = auth?.user?.longitude;

  return useQuery({
    queryKey: ['clima', lat, lon],
    queryFn: () => fetchWeather(lat!, lon!),
    enabled: !!lat && !!lon,
    staleTime: 1000 * 60 * 30,
  });
}