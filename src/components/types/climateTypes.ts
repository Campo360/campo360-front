export interface GeoResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  admin1: string;
  country_code: string;
}

export interface SelectedLocation {
  city: string;
  state: string;
  latitude: number;
  longitude: number;
}