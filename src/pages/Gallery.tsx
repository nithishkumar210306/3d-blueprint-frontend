import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';

interface Blueprint {
  _id: string;
  name: string;
  type: string;
  createdAt: string;
  thumbnail?: string;
}

const Gallery: React.FC = () => {
  const [blueprints, setBlueprints] = useState<Blueprint[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    loadBlueprints();
  }, [filter]);

  const loadBlueprints = async () => {
    try {
      setLoading(true);
      const response = await api.get('/blueprints');
      let data = response.data;
      
      if (filter !== 'all') {
        data = data.filter((bp: Blueprint) => bp.type === filter);
      }
      
      setBlueprints(data);
    } catch (error) {
      console.error('Error loading blueprints:', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteBlueprint = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this blueprint?')) {
      return;
    }

    try {
      await api.delete(`/blueprints/${id}`);
      loadBlueprints();
    } catch (error) {
      console.error('Error deleting blueprint:', error);
      alert('Failed to delete blueprint');
    }
  };

  const buildingTypes = [
    'all', 'House', 'Mall', 'Skyscraper', 'School', 
    'Industry', 'College', 'Restaurant', 'Hotel'
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">Blueprint Gallery</h1>

        {/* Filter */}
        <div className="mb-8 flex flex-wrap gap-2">
          {buildingTypes.map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === type
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {type === 'all' ? 'All' : type}
            </button>
          ))}
        </div>

        {/* Blueprints Grid */}
        {blueprints.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-xl text-gray-600 mb-4">No blueprints found</p>
            <Link
              to="/designer"
              className="text-primary-600 hover:text-primary-700 font-semibold"
            >
              Create your first blueprint
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {blueprints.map((blueprint) => (
              <div
                key={blueprint._id}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden"
              >
                <Link to={`/designer/${blueprint._id}`}>
                  <div className="h-48 bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
                    {blueprint.thumbnail ? (
                      <img
                        src={blueprint.thumbnail}
                        alt={blueprint.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-6xl text-white opacity-50">
                        {blueprint.type === 'House' ? '🏠' :
                         blueprint.type === 'Mall' ? '🏬' :
                         blueprint.type === 'Skyscraper' ? '🏙️' :
                         blueprint.type === 'School' ? '🏫' :
                         blueprint.type === 'Industry' ? '🏭' :
                         blueprint.type === 'College' ? '🎓' :
                         blueprint.type === 'Restaurant' ? '🍽️' :
                         blueprint.type === 'Hotel' ? '🏨' : '🏗️'}
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-lg mb-1 text-gray-800">
                      {blueprint.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">{blueprint.type}</p>
                    <p className="text-xs text-gray-400">
                      {new Date(blueprint.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </Link>
                <div className="px-4 pb-4 flex gap-2">
                  <Link
                    to={`/designer/${blueprint._id}`}
                    className="flex-1 text-center px-3 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 text-sm"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      deleteBlueprint(blueprint._id);
                    }}
                    className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;

