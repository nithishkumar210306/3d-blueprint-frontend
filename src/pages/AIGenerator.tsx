import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';

const AIGenerator: React.FC = () => {
  const [buildingType, setBuildingType] = useState('House');
  const [description, setDescription] = useState('');
  const [generating, setGenerating] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const buildingTypes = [
    'House', 'Mall', 'Skyscraper', 'School',
    'Industry', 'College', 'Restaurant', 'Hotel'
  ];

  const handleGenerate = async () => {
    if (!description.trim()) {
      alert('Please enter a description');
      return;
    }

    setGenerating(true);
    setError(null);

    try {
      const response = await api.post('/ai-generate', {
        buildingType,
        description,
      });

      setResult(response.data);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to generate design');
      console.error('Generation error:', err);
    } finally {
      setGenerating(false);
    }
  };

  const handleSaveBlueprint = async () => {
    if (!result || !result.components) {
      alert('No blueprint data to save');
      return;
    }

    try {
      const blueprintData = {
        name: `AI Generated ${buildingType}`,
        type: buildingType,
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
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">AI Design Generator</h1>

        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Generate Design Ideas</h2>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Building Type
              </label>
              <select
                value={buildingType}
                onChange={(e) => setBuildingType(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {buildingTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Design Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your design requirements. For example: 'A modern 2-story house with open floor plan, large windows, and a spacious kitchen'"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent h-32"
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={generating || !description.trim()}
              className="w-full px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
            >
              {generating ? 'Generating Design...' : 'Generate AI Design'}
            </button>

            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                {error}
              </div>
            )}
          </div>
        </div>

        {result && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-2xl font-semibold mb-4">Generated Design</h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-700">Design Overview:</h3>
                <p className="text-gray-600 mt-1">{result.description || 'AI-generated design'}</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-700 mb-2">Components:</h3>
                <p className="text-gray-600">{result.components?.length || 0} components generated</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-700 mb-2">Suggested Features:</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  {result.features?.map((feature: string, idx: number) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
              </div>

              <button
                onClick={handleSaveBlueprint}
                className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold"
              >
                Save as Blueprint
              </button>
            </div>
          </div>
        )}

        {/* Sample Prompts */}
        <div className="bg-gray-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Sample Prompts</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              'Modern minimalist house with clean lines and open spaces',
              'Commercial mall with multiple floors and retail spaces',
              'Sustainable school building with green architecture',
              'Luxury hotel with multiple wings and facilities',
            ].map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => setDescription(prompt)}
                className="text-left p-4 bg-white rounded-lg border hover:border-primary-500 hover:shadow-md transition-all"
              >
                <p className="text-sm text-gray-700">{prompt}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIGenerator;

