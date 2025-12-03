import React from "react";

interface EnvironmentSettingsProps {
  onUpdateEnvironment: (settings: any) => void;
  settings: any;
}

export const EnvironmentSettings: React.FC<EnvironmentSettingsProps> = ({
  onUpdateEnvironment,
  settings,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-4">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        Environment Settings
      </h3>

      <div className="space-y-4">
        {/* Time of Day */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Time of Day
          </label>
          <select
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            value={settings.timeOfDay}
            onChange={(e) =>
              onUpdateEnvironment({ ...settings, timeOfDay: e.target.value })
            }
          >
            <option value="morning">Morning</option>
            <option value="noon">Noon</option>
            <option value="evening">Evening</option>
            <option value="night">Night</option>
          </select>
        </div>

        {/* Weather */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Weather
          </label>
          <select
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            value={settings.weather}
            onChange={(e) =>
              onUpdateEnvironment({ ...settings, weather: e.target.value })
            }
          >
            <option value="clear">Clear</option>
            <option value="cloudy">Cloudy</option>
            <option value="overcast">Overcast</option>
            <option value="rainy">Rainy</option>
          </select>
        </div>

        {/* Ground Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Ground Type
          </label>
          <select
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            value={settings.groundType}
            onChange={(e) =>
              onUpdateEnvironment({ ...settings, groundType: e.target.value })
            }
          >
            <option value="grass">Grass</option>
            <option value="concrete">Concrete</option>
            <option value="asphalt">Asphalt</option>
            <option value="dirt">Dirt</option>
          </select>
        </div>

        {/* Shadows */}
        <div>
          <label className="flex items-center">
            <input
              type="checkbox"
              className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              checked={settings.shadows}
              onChange={(e) =>
                onUpdateEnvironment({ ...settings, shadows: e.target.checked })
              }
            />
            <span className="ml-2 text-sm text-gray-700">Enable Shadows</span>
          </label>
        </div>

        {/* Ambient Light */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Ambient Light Intensity
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={settings.ambientLight}
            onChange={(e) =>
              onUpdateEnvironment({
                ...settings,
                ambientLight: parseFloat(e.target.value),
              })
            }
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
};
