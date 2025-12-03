import React from "react";
import { buildingModels } from "./buildingModels";

interface BuildingOption {
  id: string;
  name: string;
  type: string;
  thumbnail: string;
  description: string;
}

const buildingOptions: BuildingOption[] = [
  {
    id: "modern-office",
    name: "Modern Office",
    type: "office",
    thumbnail: "/images/thumbnails/modern-office.jpg",
    description: "Contemporary office building with glass facade",
  },
  {
    id: "skyscraper",
    name: "Skyscraper",
    type: "commercial",
    thumbnail: "/images/thumbnails/skyscraper.jpg",
    description: "High-rise commercial building",
  },
  {
    id: "residential-house",
    name: "Residential House",
    type: "residential",
    thumbnail: "/images/thumbnails/residential.jpg",
    description: "Modern single-family home",
  },
  {
    id: "shopping-mall",
    name: "Shopping Mall",
    type: "commercial",
    thumbnail: "/images/thumbnails/mall.jpg",
    description: "Large retail complex",
  },
  {
    id: "school",
    name: "School Campus",
    type: "educational",
    thumbnail: "/images/thumbnails/school.jpg",
    description: "Educational facility with multiple buildings",
  },
  {
    id: "restaurant",
    name: "Restaurant",
    type: "commercial",
    thumbnail: "/images/thumbnails/restaurant.jpg",
    description: "Modern dining establishment",
  },
];

interface BuildingPaletteProps {
  onSelect: (building: BuildingOption) => void;
}

export const BuildingPalette: React.FC<BuildingPaletteProps> = ({
  onSelect,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4 max-h-[calc(100vh-200px)] overflow-y-auto">
      {buildingOptions.map((building) => (
        <div
          key={building.id}
          className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-200 cursor-pointer"
          onClick={() => onSelect(building)}
        >
          <div className="relative aspect-video">
            <img
              src={building.thumbnail}
              alt={building.name}
              className="w-full h-full object-cover rounded-t-lg"
            />
          </div>
          <div className="p-4">
            <h3 className="text-lg font-semibold text-gray-800">
              {building.name}
            </h3>
            <p className="text-sm text-gray-600 mt-1">{building.description}</p>
            <span className="inline-block mt-2 px-2 py-1 bg-primary-100 text-primary-800 text-xs rounded-full">
              {building.type}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};
