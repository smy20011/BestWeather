
export interface WeatherCriteria {
  country: string;
  minTemp: number;
  maxTemp: number;
  conditions: string[];
}

export interface CityWeatherData {
  name: string;
  temperature: number;
  condition: string;
  windSpeed: number;
  humidity: number;
}

export interface GeminiApiResponse {
  bestCity: CityWeatherData;
  otherCities: CityWeatherData[];
}
