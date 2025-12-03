import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Grid } from '@react-three/drei';

const ImageAnalysis: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreview(URL.createObjectURL(file));
      setResult(null);
      setError(null);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) {
      alert('Please select an image first');
      return;
    }

    setAnalyzing(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('image', selectedFile);

      const response = await api.post('/analyze-image', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setResult(response.data);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to analyze image');
      console.error('Analysis error:', err);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleSaveBlueprint = async () => {
    if (!result || !result.components) {
      alert('No blueprint data to save');
      return;
    }

    try {
      const blueprintData = {
        name: `Auto-generated from ${selectedFile?.name || 'image'}`,
        type: result.buildingType || 'House',
        components: result.components,
      };

      const response = await api.post('/blueprints', blueprintData);
      navigate(`/designer/${response.data._id}`);
    } catch (err) {
      console.error('Error saving blueprint:', err);
      alert('Failed to save blueprint');
    }
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">Image Analysis</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-semibold mb-4">Upload Building Image</h2>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Image
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100"
              />
            </div>

            {preview && (
              <div className="mb-6">
                <img
                  src={preview}
                  alt="Preview"
                  className="w-full h-64 object-cover rounded-lg border"
                />
              </div>
            )}

            <button
              onClick={handleAnalyze}
              disabled={!selectedFile || analyzing}
              className="w-full px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
            >
              {analyzing ? 'Analyzing...' : 'Analyze Image'}
            </button>

            {error && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                {error}
              </div>
            )}
          </div>

          {/* Results Section */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-semibold mb-4">Analysis Results</h2>
            
            {result ? (
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-700">Detected Building Type:</h3>
                  <p className="text-lg text-primary-600">{result.buildingType}</p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">3D Blueprint Preview:</h3>
                  <div className="h-64 bg-gray-100 rounded-lg overflow-hidden">
                    <Canvas>
                      <PerspectiveCamera makeDefault position={[5, 5, 5]} />
                      <ambientLight intensity={0.5} />
                      <directionalLight position={[10, 10, 5]} intensity={1} />
                      <OrbitControls />
                      <Grid args={[20, 20]} />
                      {result.components?.map((comp: any, idx: number) => (
                        <mesh key={idx} position={comp.position} scale={comp.scale}>
                          <boxGeometry args={comp.type === 'box' ? [1, 1, 1] : [0.5, 1, 0.5]} />
                          <meshStandardMaterial color={comp.color || '#3b82f6'} />
                        </mesh>
                      ))}
                    </Canvas>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">Components Detected:</h3>
                  <p className="text-gray-600">{result.components?.length || 0} components</p>
                </div>

                <button
                  onClick={handleSaveBlueprint}
                  className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold"
                >
                  Save as Blueprint
                </button>
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500">
                <p>Upload an image and click "Analyze Image" to see results</p>
              </div>
            )}
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-8 bg-blue-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-2 text-blue-900">How It Works</h3>
          <ul className="list-disc list-inside space-y-2 text-blue-800">
            <li>Upload an image of a building or construction site</li>
            <li>Our CNN model analyzes the image to identify building type and structure</li>
            <li>The system generates a 3D blueprint based on the detected features</li>
            <li>You can save the generated blueprint and continue editing it</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ImageAnalysis;

