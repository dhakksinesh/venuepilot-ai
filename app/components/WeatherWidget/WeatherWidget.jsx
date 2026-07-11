"use client";
import React, { useState } from 'react';
import { CloudRain, Sun, Wind, Droplets } from 'lucide-react';

export default function WeatherWidget({ weatherData }) {
  const [imgError, setImgError] = useState(false);

  if (!weatherData) return null;

  const { temperature, weatherCondition, precipitationProbability, humidity, windSpeed, uvIndex, iconBaseUri } = weatherData;
  const isHighRain = precipitationProbability > 40;
  const isHighUV = uvIndex > 6;

  let rainColor = "text-emerald-600";
  if (precipitationProbability >= 20 && precipitationProbability <= 50) rainColor = "text-yellow-600";
  if (precipitationProbability > 50) rainColor = "text-red-600";

  const renderIcon = () => {
    const condition = weatherCondition.toLowerCase();
    let FallbackIcon = Sun;
    if (condition.includes('cloud')) FallbackIcon = CloudRain;
    if (condition.includes('rain') || condition.includes('showers')) FallbackIcon = CloudRain;

    if (iconBaseUri && !imgError) {
      return (
        <img
          src={iconBaseUri}
          alt={weatherCondition}
          className="w-full h-full object-contain"
          onError={() => setImgError(true)}
        />
      );
    }

    return <FallbackIcon className="w-12 h-12 text-black stroke-[3px]" />;
  };

  return (
    <div className="bg-white brutal-border p-6 brutal-shadow brutal-hover transition-colors">
      <h3 className="text-xl font-black text-black mb-4 flex items-center uppercase tracking-tight">
        <Sun className="w-6 h-6 mr-2 text-black fill-white" /> Event Weather
      </h3>

      {isHighRain && (
        <div className="mb-4 bg-[#ff90e8] border-2 border-black text-black text-sm font-black px-3 py-2 flex items-center gap-2 brutal-shadow-sm">
          <CloudRain className="w-4 h-4" /> UMBRELLA ALERT!
        </div>
      )}

      {isHighUV && (
        <div className="mb-4 bg-[#00f5d4] border-2 border-black text-black text-sm font-black px-3 py-2 flex items-center gap-2 brutal-shadow-sm">
          <Sun className="w-4 h-4" /> SUNSCREEN ALERT!
        </div>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 bg-[#ffc900] brutal-border flex items-center justify-center p-2">
            {renderIcon()}
          </div>
          <div>
            <div className="text-4xl font-black text-black leading-none">{temperature}°C</div>
            <div className="text-black font-bold uppercase text-xs tracking-widest mt-1">{weatherCondition}</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-0 mt-6 brutal-border divide-x-2 divide-black">
        <div className="flex flex-col items-center py-2 px-1">
          <span className="text-[10px] font-black uppercase mb-1 text-black opacity-70">Rain</span>
          <span className="font-black text-lg text-black">{precipitationProbability}%</span>
        </div>
        <div className="flex flex-col items-center py-2 px-1">
          <span className="text-[10px] font-black uppercase mb-1 text-black opacity-70">Wind</span>
          <span className="font-black text-lg text-black">{windSpeed} <span className="text-[10px]">km/h</span></span>
        </div>
        <div className="flex flex-col items-center py-2 px-1">
          <span className="text-[10px] font-black uppercase mb-1 text-black opacity-70">UV/Hum</span>
          <span className="font-black text-lg text-black">{uvIndex} <span className="text-[10px]">/ {humidity}%</span></span>
        </div>
      </div>
    </div>
  );
}
