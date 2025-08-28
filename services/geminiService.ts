
import { GoogleGenAI, Type } from "@google/genai";
import type { WeatherCriteria, GeminiApiResponse } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    bestCity: {
      type: Type.OBJECT,
      properties: {
        name: { type: Type.STRING },
        temperature: { type: Type.NUMBER },
        condition: { type: Type.STRING },
        windSpeed: { type: Type.NUMBER },
        humidity: { type: Type.NUMBER },
      },
      required: ["name", "temperature", "condition", "windSpeed", "humidity"],
    },
    otherCities: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          temperature: { type: Type.NUMBER },
          condition: { type: Type.STRING },
          windSpeed: { type: Type.NUMBER },
          humidity: { type: Type.NUMBER },
        },
        required: ["name", "temperature", "condition", "windSpeed", "humidity"],
      },
    },
  },
  required: ["bestCity", "otherCities"],
};

export const findBestWeatherCity = async (criteria: WeatherCriteria): Promise<GeminiApiResponse> => {
  const prompt = `
    Act as a weather data analyst. Your task is to find the best city for weather in ${criteria.country} based on specific criteria.

    Follow these steps precisely:
    1.  Internally, identify 5-7 major, distinct cities in ${criteria.country}.
    2.  For each of these cities, generate realistic current weather data including temperature in Celsius, a weather condition (e.g., "Sunny", "Cloudy", "Rain", "Partly Cloudy"), wind speed in km/h, and humidity percentage.
    3.  Analyze the generated weather data against the user's desired criteria:
        - Temperature between ${criteria.minTemp}°C and ${criteria.maxTemp}°C.
        - Weather conditions must be one of: ${criteria.conditions.join(", ")}.
        - Lower wind speed is preferable.
        - The city must strictly meet the temperature and condition criteria.
    4.  From the cities that meet the criteria, select the single best city. The "best" city should be the one most centrally located within the temperature range and have pleasant conditions (e.g. low wind). If multiple cities are equally good, pick one.
    5.  If NO city strictly meets the criteria, choose the one that comes closest to the ideal conditions.
    6.  Return the result in the specified JSON format. The 'bestCity' should be the single city you selected, and 'otherCities' should be the list of the other cities you considered.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.2,
      },
    });
    
    const responseText = response.text.trim();
    const parsedResponse: GeminiApiResponse = JSON.parse(responseText);

    return parsedResponse;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get weather data from AI. The model may be unable to generate a response for the selected country or criteria.");
  }
};
