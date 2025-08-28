
import React, { useState } from 'react';
import type { WeatherCriteria, CityWeatherData } from './types';
import { findBestWeatherCity } from './services/geminiService';
import CriteriaForm from './components/CriteriaForm';
import WeatherCard from './components/WeatherCard';
import LoadingSpinner from './components/LoadingSpinner';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [bestCity, setBestCity] = useState<CityWeatherData | null>(null);
  const [otherCities, setOtherCities] = useState<CityWeatherData[]>([]);

  const handleSearch = async (criteria: WeatherCriteria) => {
    setIsLoading(true);
    setError(null);
    setBestCity(null);
    setOtherCities([]);

    try {
      const result = await findBestWeatherCity(criteria);
      setBestCity(result.bestCity);
      setOtherCities(result.otherCities);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans flex flex-col items-center p-4 sm:p-6">
      <div className="w-full max-w-4xl mx-auto">
        <header className="text-center my-6 md:my-10">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-teal-300">
            Weather Finder AI
          </h1>
          <p className="text-gray-400 mt-2 text-lg">
            Find the perfect weather in any country based on your preferences.
          </p>
        </header>

        <main>
          <CriteriaForm onSubmit={handleSearch} isLoading={isLoading} />

          {isLoading && <LoadingSpinner />}
          
          {error && (
            <div className="mt-8 text-center bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg">
              <p className="font-bold">Error</p>
              <p>{error}</p>
            </div>
          )}

          {bestCity && (
            <div className="mt-10 animate-fade-in">
              <h2 className="text-3xl font-bold text-center mb-6 text-teal-300">Best City Found!</h2>
              <div className="flex justify-center">
                 <WeatherCard cityData={bestCity} isBest={true} />
              </div>
            </div>
          )}
          
          {otherCities.length > 0 && (
            <div className="mt-12 animate-fade-in">
              <h3 className="text-2xl font-bold text-center mb-6 text-gray-400">Other Cities Considered</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {otherCities.map((city) => (
                  <WeatherCard key={city.name} cityData={city} isBest={false} />
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
       <footer className="w-full max-w-4xl mx-auto text-center py-6 mt-10 text-gray-500 text-sm">
          <p>Powered by Google Gemini</p>
      </footer>
    </div>
  );
};

export default App;
