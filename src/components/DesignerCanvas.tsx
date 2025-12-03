import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  PerspectiveCamera,
  Environment,
  Sky,
  Grid,
} from "@react-three/drei";
import { BuildingPalette } from "./buildings/BuildingPalette";
import { defaultEnvironmentSettings } from "../types/buildings";
import { EnvironmentSettings } from "./EnvironmentSettings";

export const DesignerCanvas: React.FC = () => {
  const [envSettings, setEnvSettings] = React.useState(
    defaultEnvironmentSettings
  );

  return (
    <div className="w-full h-full">
      <div className="absolute top-4 right-4 z-10 w-64">
        <EnvironmentSettings
          settings={envSettings}
          onUpdateEnvironment={setEnvSettings}
        />
      </div>
      <Canvas shadows camera={{ position: [10, 10, 10] }}>
        <Suspense fallback={null}>
          {/* Environment */}
          <Environment
            preset={envSettings.weather === "clear" ? "sunset" : "city"}
          />
          <Sky
            distance={45000}
            sunPosition={[0, 1, 0]}
            inclination={envSettings.timeOfDay === "noon" ? 1 : 0.5}
            azimuth={0.25}
          />

          {/* Lights */}
          <ambientLight intensity={envSettings.ambientLight} />
          <directionalLight
            castShadow={envSettings.shadows}
            position={[10, 10, 10]}
            intensity={1.5}
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
          />

          {/* Ground */}
          <mesh
            receiveShadow
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, -0.1, 0]}
          >
            <planeGeometry args={[100, 100]} />
            <meshStandardMaterial
              color={
                envSettings.groundType === "grass"
                  ? "#3f6d3f"
                  : envSettings.groundType === "concrete"
                  ? "#a0a0a0"
                  : envSettings.groundType === "asphalt"
                  ? "#2f2f2f"
                  : "#8b4513"
              }
            />
          </mesh>

          {/* Grid Helper */}
          <Grid
            infiniteGrid
            cellSize={1}
            cellThickness={0.5}
            cellColor="#6f6f6f"
            sectionSize={3}
            sectionThickness={1}
            sectionColor="#9f9f9f"
            fadeDistance={100}
            fadeStrength={1}
          />

          {/* Controls */}
          <OrbitControls
            enableDamping
            dampingFactor={0.05}
            minDistance={5}
            maxDistance={100}
            maxPolarAngle={Math.PI / 2}
          />
          <PerspectiveCamera makeDefault fov={75} position={[10, 10, 10]} />
        </Suspense>
      </Canvas>
    </div>
  );
};
