
import React from 'react';
import type { CityWeatherData } from '../types';
import SunIcon from './icons/SunIcon';
import CloudIcon from './icons/CloudIcon';
import PartlyCloudyIcon from './icons/PartlyCloudyIcon';
import WindIcon from './icons/WindIcon';
import DropletIcon from './icons/DropletIcon';


interface WeatherCardProps {
  cityData: CityWeatherData;
  isBest: boolean;
}

const WeatherIcon: React.FC<{ condition: string; className?: string }> = ({ condition, className = 'w-16 h-16' }) => {
  switch (condition.toLowerCase()) {
    case 'sunny':
    case 'clear':
      return <SunIcon className={className} />;
    case 'partly cloudy':
      return <PartlyCloudyIcon className={className} />;
    case 'cloudy':
    case 'overcast':
      return <CloudIcon className={className} />;
    default:
      return <PartlyCloudyIcon className={className} />; // A good default
  }
};


const WeatherCard: React.FC<WeatherCardProps> = ({ cityData, isBest }) => {
  const cardClasses = isBest
    ? 'bg-gradient-to-br from-teal-900 via-gray-900 to-gray-900 border-2 border-teal-400 shadow-2xl shadow-teal-500/20 transform scale-105'
    : 'bg-gray-800/70 border border-gray-700';

  return (
    <div className={`rounded-xl p-6 w-full max-w-sm transition-all duration-300 ${cardClasses}`}>
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-2xl font-bold text-white">{cityData.name}</h3>
          <p className="text-gray-400 capitalize">{cityData.condition}</p>
        </div>
        <div className="text-teal-300">
          <WeatherIcon condition={cityData.condition} className="w-20 h-20" />
        </div>
      </div>
      <div className="mt-4 mb-6">
        <p className="text-6xl font-bold text-white">{Math.round(cityData.temperature)}°<span className="text-4xl align-top text-gray-400">C</span></p>
      </div>
      <div className="flex justify-between text-gray-300 border-t border-gray-700 pt-4">
        <div className="flex items-center space-x-2">
            <WindIcon className="w-5 h-5 text-gray-400" />
            <span>{cityData.windSpeed} km/h</span>
        </div>
        <div className="flex items-center space-x-2">
            <DropletIcon className="w-5 h-5 text-gray-400"/>
            <span>{cityData.humidity}%</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
