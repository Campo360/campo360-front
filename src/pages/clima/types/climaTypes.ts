export interface CurrentWeather {
  temperature: number;
  humidity: number;
  windSpeed: number;
  precipitation: number;
  weatherCode: number;
}

export interface DailyForecast {
  date: string;
  weatherCode: number;
  maxTemp: number;
  minTemp: number;
  precipitationSum: number;
}

export interface WeatherData {
  current: CurrentWeather;
  daily: DailyForecast[];
}

export interface WeatherIconProps {
  code: number;
  size?: number;
  color: string;
}