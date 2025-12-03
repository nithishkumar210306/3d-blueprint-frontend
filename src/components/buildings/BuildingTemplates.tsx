import React from "react";
import { useGLTF } from "@react-three/drei";
import { buildingModels } from "./buildingModels";

export const ModernOffice = ({
  position,
  rotation,
  scale = [2, 2, 2],
}: any) => {
  const { scene } = useGLTF(buildingModels.modernOffice);
  return (
    <primitive
      object={scene}
      position={position}
      rotation={rotation}
      scale={scale}
    />
  );
};

export const Skyscraper = ({ position, rotation, scale = [3, 3, 3] }: any) => {
  const { scene } = useGLTF(buildingModels.skyscraper);
  return (
    <primitive
      object={scene}
      position={position}
      rotation={rotation}
      scale={scale}
    />
  );
};

export const ResidentialHouse = ({
  position,
  rotation,
  scale = [2, 2, 2],
}: any) => {
  const { scene } = useGLTF(buildingModels.residentialHouse);
  return (
    <primitive
      object={scene}
      position={position}
      rotation={rotation}
      scale={scale}
    />
  );
};

export const ShoppingMall = ({
  position,
  rotation,
  scale = [0.05, 0.05, 0.05],
}: any) => {
  const { scene } = useGLTF(buildingModels.shoppingMall);
  return (
    <primitive
      object={scene}
      position={position}
      rotation={rotation}
      scale={scale}
    />
  );
};

export const School = ({ position, rotation, scale = [1, 1, 1] }: any) => {
  const { scene } = useGLTF(buildingModels.school);
  return (
    <primitive
      object={scene}
      position={position}
      rotation={rotation}
      scale={scale}
    />
  );
};

export const Restaurant = ({ position, rotation, scale = [2, 2, 2] }: any) => {
  const { scene } = useGLTF(buildingModels.restaurant);
  return (
    <primitive
      object={scene}
      position={position}
      rotation={rotation}
      scale={scale}
    />
  );
};
