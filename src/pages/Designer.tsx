import React, { useState, useRef, useEffect, Suspense } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  PerspectiveCamera,
  Grid,
  Environment,
  Sky,
  Box,
  Cylinder,
  Sphere,
} from "@react-three/drei";
import * as THREE from "three";
import { api } from "../services/api";
import { BuildingPalette } from "../components/buildings/BuildingPalette";
import {
  ModernOffice,
  Skyscraper,
  ResidentialHouse,
  ShoppingMall,
  School,
  Restaurant,
} from "../components/buildings/BuildingTemplates";
import {
  EnvironmentSettings,
  defaultEnvironmentSettings,
} from "../types/buildings";
import { EnvironmentSettings as EnvironmentSettingsPanel } from "../components/EnvironmentSettings";

interface Blueprint {
  _id?: string;
  name: string;
  type: string;
  components: (Component | BuildingComponent)[];
  createdAt?: string;
  environment?: EnvironmentSettings;
}

interface Component {
  id: string;
  type: "box" | "cylinder" | "sphere" | "building";
  position: [number, number, number];
  scale: [number, number, number];
  rotation: [number, number, number];
  color?: string;
  buildingType?: string;
}

interface BuildingComponent extends Component {
  type: "building";
  buildingType: string;
}

const Designer: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();
  const [blueprint, setBlueprint] = useState<Blueprint>({
    name: "",
    type: "Professional",
    components: [],
    environment: defaultEnvironmentSettings,
  });
  const [components, setComponents] = useState<Component[]>([]);
  const [selectedComponent, setSelectedComponent] = useState<string | null>(
    null
  );
  const [isSaving, setIsSaving] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [saveName, setSaveName] = useState("");

  useEffect(() => {
    if (id) {
      loadBlueprint(id);
    }
  }, [id]);

  const loadBlueprint = async (blueprintId: string) => {
    try {
      const response = await api.get(`/blueprints/${blueprintId}`);
      const data = response.data;
      setBlueprint(data);
      setComponents(data.components || []);
      setSaveName(data.name);
    } catch (error) {
      console.error("Error loading blueprint:", error);
    }
  };

  const addComponent = (type: "box" | "cylinder" | "sphere") => {
    const newComponent: Component = {
      id: `comp-${Date.now()}`,
      type,
      position: [0, 1, 0],
      scale: [1, 1, 1],
      rotation: [0, 0, 0],
      color: "#3b82f6",
    };
    setComponents([...components, newComponent]);
  };

  const updateComponent = (id: string, updates: Partial<Component>) => {
    setComponents(
      components.map((comp) =>
        comp.id === id ? { ...comp, ...updates } : comp
      )
    );
  };

  const deleteComponent = (id: string) => {
    setComponents(components.filter((comp) => comp.id !== id));
    if (selectedComponent === id) {
      setSelectedComponent(null);
    }
  };

  const handleSave = async () => {
    if (!saveName.trim()) {
      alert("Please enter a name for your blueprint");
      return;
    }

    setIsSaving(true);
    try {
      const blueprintData = {
        name: saveName,
        type: blueprint.type,
        components,
      };

      if (id) {
        await api.put(`/blueprints/${id}`, blueprintData);
      } else {
        const response = await api.post("/blueprints", blueprintData);
        navigate(`/designer/${response.data._id}`);
      }
      setShowSaveModal(false);
      alert("Blueprint saved successfully!");
    } catch (error) {
      console.error("Error saving blueprint:", error);
      alert("Failed to save blueprint");
    } finally {
      setIsSaving(false);
    }
  };

  const exportModel = () => {
    const data = JSON.stringify({ ...blueprint }, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${blueprint.name || "blueprint"}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importModel = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target?.result as string);
          setComponents(data.components || []);
          setBlueprint({ ...blueprint, ...data });
          setSaveName(data.name || "");
        } catch (error) {
          alert("Invalid file format");
        }
      };
      reader.readAsText(file);
    }
  };

  const renderComponent = (comp: Component) => {
    const props = {
      key: comp.id,
      position: comp.position,
      scale: comp.scale,
      rotation: comp.rotation,
      onClick: () => setSelectedComponent(comp.id),
      onPointerOver: () => (document.body.style.cursor = "pointer"),
      onPointerOut: () => (document.body.style.cursor = "default"),
    };

    if (comp.id === selectedComponent) {
      return (
        <group {...props}>
          {comp.type === "box" && (
            <Box args={[1, 1, 1]}>
              <meshStandardMaterial color={comp.color} />
            </Box>
          )}
          {comp.type === "cylinder" && (
            <Cylinder args={[0.5, 0.5, 1, 32]}>
              <meshStandardMaterial color={comp.color} />
            </Cylinder>
          )}
          {comp.type === "sphere" && (
            <Sphere args={[0.5, 32, 32]}>
              <meshStandardMaterial color={comp.color} />
            </Sphere>
          )}
        </group>
      );
    }

    return (
      <group {...props}>
        {comp.type === "box" && (
          <Box args={[1, 1, 1]}>
            <meshStandardMaterial color={comp.color} />
          </Box>
        )}
        {comp.type === "cylinder" && (
          <Cylinder args={[0.5, 0.5, 1, 32]}>
            <meshStandardMaterial color={comp.color} />
          </Cylinder>
        )}
        {comp.type === "sphere" && (
          <Sphere args={[0.5, 32, 32]}>
            <meshStandardMaterial color={comp.color} />
          </Sphere>
        )}
      </group>
    );
  };

  return (
    <div className="flex flex-col h-screen">
      {/* Toolbar */}
      <div className="bg-white border-b shadow-sm p-4">
        <div className="flex flex-wrap items-center gap-4">
          <select
            value={blueprint.type}
            onChange={(e) =>
              setBlueprint({ ...blueprint, type: e.target.value })
            }
            className="px-4 py-2 border rounded-lg"
          >
            <option>House</option>
            <option>Mall</option>
            <option>Skyscraper</option>
            <option>School</option>
            <option>Industry</option>
            <option>College</option>
            <option>Restaurant</option>
            <option>Hotel</option>
          </select>

          <div className="flex gap-2">
            <button
              onClick={() => addComponent("box")}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            >
              Add Box
            </button>
            <button
              onClick={() => addComponent("cylinder")}
              className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
            >
              Add Cylinder
            </button>
            <button
              onClick={() => addComponent("sphere")}
              className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600"
            >
              Add Sphere
            </button>
          </div>

          <div className="flex gap-2 ml-auto">
            <button
              onClick={exportModel}
              className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
            >
              Export
            </button>
            <label className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 cursor-pointer">
              Import
              <input
                type="file"
                accept=".json"
                onChange={importModel}
                className="hidden"
              />
            </label>
            <button
              onClick={() => setShowSaveModal(true)}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
            >
              Save
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex">
        {/* 3D Canvas */}
        <div className="flex-1 bg-gray-100">
          <Canvas>
            <PerspectiveCamera makeDefault position={[5, 5, 5]} />
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
            <OrbitControls />
            <Grid args={[20, 20]} cellColor="#888" sectionColor="#444" />
            {components.map(renderComponent)}
          </Canvas>
        </div>

        {/* Properties Panel */}
        <div className="w-80 bg-white border-l p-4 overflow-y-auto">
          <h3 className="text-lg font-semibold mb-4">Properties</h3>
          {selectedComponent ? (
            <ComponentProperties
              component={components.find((c) => c.id === selectedComponent)!}
              onUpdate={(updates) =>
                updateComponent(selectedComponent, updates)
              }
              onDelete={() => deleteComponent(selectedComponent)}
            />
          ) : (
            <p className="text-gray-500">
              Select a component to edit properties
            </p>
          )}
        </div>
      </div>

      {/* Save Modal */}
      {showSaveModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h2 className="text-xl font-bold mb-4">Save Blueprint</h2>
            <input
              type="text"
              value={saveName}
              onChange={(e) => setSaveName(e.target.value)}
              placeholder="Blueprint name"
              className="w-full px-4 py-2 border rounded-lg mb-4"
            />
            <div className="flex gap-2">
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50"
              >
                {isSaving ? "Saving..." : "Save"}
              </button>
              <button
                onClick={() => setShowSaveModal(false)}
                className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

interface ComponentPropertiesProps {
  component: Component;
  onUpdate: (updates: Partial<Component>) => void;
  onDelete: () => void;
}

const ComponentProperties: React.FC<ComponentPropertiesProps> = ({
  component,
  onUpdate,
  onDelete,
}) => {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">Position X</label>
        <input
          type="number"
          value={component.position[0]}
          onChange={(e) =>
            onUpdate({
              position: [
                parseFloat(e.target.value),
                component.position[1],
                component.position[2],
              ],
            })
          }
          className="w-full px-3 py-2 border rounded-lg"
          step="0.1"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Position Y</label>
        <input
          type="number"
          value={component.position[1]}
          onChange={(e) =>
            onUpdate({
              position: [
                component.position[0],
                parseFloat(e.target.value),
                component.position[2],
              ],
            })
          }
          className="w-full px-3 py-2 border rounded-lg"
          step="0.1"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Position Z</label>
        <input
          type="number"
          value={component.position[2]}
          onChange={(e) =>
            onUpdate({
              position: [
                component.position[0],
                component.position[1],
                parseFloat(e.target.value),
              ],
            })
          }
          className="w-full px-3 py-2 border rounded-lg"
          step="0.1"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Scale</label>
        <input
          type="number"
          value={component.scale[0]}
          onChange={(e) => {
            const scale = parseFloat(e.target.value);
            onUpdate({ scale: [scale, scale, scale] });
          }}
          className="w-full px-3 py-2 border rounded-lg"
          step="0.1"
          min="0.1"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Color</label>
        <input
          type="color"
          value={component.color}
          onChange={(e) => onUpdate({ color: e.target.value })}
          className="w-full h-10 border rounded-lg"
        />
      </div>
      <button
        onClick={onDelete}
        className="w-full px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
      >
        Delete Component
      </button>
    </div>
  );
};

export default Designer;
