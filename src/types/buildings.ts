import { GLTF } from "three/examples/jsm/loaders/GLTFLoader";
import * as THREE from "three";

export interface BuildingModelProps {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
}

export type BuildingGLTF = GLTF & {
  nodes: {
    [key: string]: THREE.Mesh;
  };
  materials: {
    [key: string]: THREE.Material;
  };
};

export interface EnvironmentSettings {
  timeOfDay: "morning" | "noon" | "evening" | "night";
  weather: "clear" | "cloudy" | "overcast" | "rainy";
  groundType: "grass" | "concrete" | "asphalt" | "dirt";
  shadows: boolean;
  ambientLight: number;
}

export const defaultEnvironmentSettings: EnvironmentSettings = {
  timeOfDay: "noon",
  weather: "clear",
  groundType: "grass",
  shadows: true,
  ambientLight: 0.5,
};
