
import React, { useState } from 'react';
import type { WeatherCriteria } from '../types';
import { COUNTRIES, WEATHER_CONDITIONS } from '../constants';

interface CriteriaFormProps {
  onSubmit: (criteria: WeatherCriteria) => void;
  isLoading: boolean;
}

const CriteriaForm: React.FC<CriteriaFormProps> = ({ onSubmit, isLoading }) => {
  const [country, setCountry] = useState<string>(COUNTRIES[0]);
  const [minTemp, setMinTemp] = useState<number>(18);
  const [maxTemp, setMaxTemp] = useState<number>(25);
  const [selectedConditions, setSelectedConditions] = useState<string[]>(["Sunny", "Partly Cloudy"]);

  const handleConditionChange = (condition: string) => {
    setSelectedConditions(prev =>
      prev.includes(condition)
        ? prev.filter(c => c !== condition)
        : [...prev, condition]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (minTemp > maxTemp) {
        alert("Minimum temperature cannot be greater than maximum temperature.");
        return;
    }
    if (selectedConditions.length === 0) {
        alert("Please select at least one weather condition.");
        return;
    }
    onSubmit({ country, minTemp, maxTemp, conditions: selectedConditions });
  };

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm p-6 sm:p-8 rounded-xl border border-gray-700 shadow-2xl">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="country" className="block text-sm font-medium text-gray-300 mb-2">Country</label>
          <select
            id="country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="w-full bg-gray-900 border border-gray-600 rounded-md py-2 px-3 text-white focus:ring-2 focus:ring-teal-400 focus:border-teal-400 transition"
          >
            {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <label htmlFor="minTemp" className="block text-sm font-medium text-gray-300 mb-2">Min Temperature (°C)</label>
                <div className="flex items-center space-x-4">
                     <input type="range" id="minTemp" min="-10" max="40" value={minTemp} onChange={(e) => setMinTemp(parseInt(e.target.value, 10))} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-teal-400"/>
                     <span className="font-mono text-teal-300 w-12 text-center">{minTemp}°C</span>
                </div>
            </div>
            <div>
                <label htmlFor="maxTemp" className="block text-sm font-medium text-gray-300 mb-2">Max Temperature (°C)</label>
                 <div className="flex items-center space-x-4">
                    <input type="range" id="maxTemp" min="-10" max="40" value={maxTemp} onChange={(e) => setMaxTemp(parseInt(e.target.value, 10))} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-teal-400"/>
                    <span className="font-mono text-teal-300 w-12 text-center">{maxTemp}°C</span>
                </div>
            </div>
        </div>

        <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Desired Conditions</label>
            <div className="flex flex-wrap gap-3">
                {WEATHER_CONDITIONS.map(condition => (
                    <button
                        type="button"
                        key={condition}
                        onClick={() => handleConditionChange(condition)}
                        className={`px-4 py-2 text-sm rounded-full transition-all duration-200 ${
                            selectedConditions.includes(condition)
                                ? 'bg-teal-500 text-white shadow-md'
                                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                        }`}
                    >
                        {condition}
                    </button>
                ))}
            </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-blue-500 to-teal-400 text-white font-bold py-3 px-4 rounded-lg hover:from-blue-600 hover:to-teal-500 focus:outline-none focus:ring-4 focus:ring-teal-500/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg"
        >
          {isLoading ? 'Searching...' : 'Find Best Weather'}
        </button>
      </form>
    </div>
  );
};

export default CriteriaForm;
