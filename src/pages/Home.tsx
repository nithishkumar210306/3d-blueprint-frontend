import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const buildingTypes = [
    { name: 'House', icon: '🏠', image: '/images/house.jpg', color: 'from-blue-400 to-blue-600' },
    { name: 'Mall', icon: '🏬', image: '/images/mall.jpg', color: 'from-purple-400 to-purple-600' },
    { name: 'Skyscraper', icon: '🏙️', image: '/images/skyscraper.jpg', color: 'from-indigo-400 to-indigo-600' },
    { name: 'School', icon: '🏫', image: '/images/school.jpg', color: 'from-green-400 to-green-600' },
    { name: 'Industry', icon: '🏭', image: '/images/industry.jpg', color: 'from-orange-400 to-orange-600' },
    { name: 'College', icon: '🎓', image: '/images/college.jpg', color: 'from-red-400 to-red-600' },
    { name: 'Restaurant', icon: '🍽️', image: '/images/restaurant.jpg', color: 'from-yellow-400 to-yellow-600' },
    { name: 'Hotel', icon: '🏨', image: '/images/hotel.jpg', color: 'from-pink-400 to-pink-600' },
  ];

  const features = [
    {
      title: 'Manual 3D Design',
      description: 'Create custom blueprints with drag-and-drop 3D components',
      icon: '🎨',
    },
    {
      title: 'AI Image Analysis',
      description: 'Upload building images to auto-generate 3D blueprints using CNN',
      icon: '🤖',
    },
    {
      title: 'AI Design Ideas',
      description: 'Get intelligent design suggestions powered by AI',
      icon: '💡',
    },
    {
      title: 'Export/Import',
      description: 'Save and load your designs in various formats',
      icon: '📦',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            3D Blueprint Designer
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-100">
            Create professional blueprints for houses, malls, skyscrapers, and more
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/designer"
              className="bg-white text-primary-700 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors shadow-lg"
            >
              Start Designing
            </Link>
            <Link
              to="/analyze"
              className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-700 transition-colors"
            >
              Analyze Image
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            Powerful Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Building Types Section */}
      <section className="py-16 px-4 bg-gray-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            Building Types
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6">
            {buildingTypes.map((building, index) => (
              <Link
                key={index}
                to="/designer"
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 overflow-hidden"
              >
                <div className={`h-32 bg-gradient-to-br ${building.color} flex items-center justify-center`}>
                  <span className="text-6xl">{building.icon}</span>
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800 text-center">{building.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4 text-gray-800">
            Ready to Create Your Blueprint?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Start designing professional 3D blueprints for your construction projects
          </p>
          <Link
            to="/designer"
            className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg"
          >
            Get Started Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;

