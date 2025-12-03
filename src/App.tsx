import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Designer from './pages/Designer';
import Gallery from './pages/Gallery';
import ImageAnalysis from './pages/ImageAnalysis';
import AIGenerator from './pages/AIGenerator';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/designer" element={<Designer />} />
          <Route path="/designer/:id" element={<Designer />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/analyze" element={<ImageAnalysis />} />
          <Route path="/ai-generator" element={<AIGenerator />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

