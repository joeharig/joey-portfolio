import React from 'react';
import { 
  Route,
  Routes,
  BrowserRouter as Router
 } from 'react-router';
import ScrollToTop from './components/ScrollToTop';
import LandingPage from './pages/LandingPage';
import Blu360 from './pages/caseStudies/Blu360';
import WhatTheHelp from './pages/caseStudies/WhatTheHelp';
import DesignGallery from './pages/caseStudies/DesignGallery';
import NotFound from './pages/NotFound';
import Nav from './components/navigation/Nav';
import Footer from './components/sections/Footer';

const App = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="App">
          <Routes>
            <Route path="/projects/blu360" element={<><Nav route='' /><Blu360 /></>} />
            <Route path="/projects/what_the_help" element={<><Nav route='' /><WhatTheHelp /></>} />
            <Route path="/design_gallery" element={<><Nav route='' /><DesignGallery /></>} />
            <Route path="/" element={<><Nav route='home' /><LandingPage /></>} />
            <Route path="*" element={<><Nav route='' /><NotFound /></>} />
          </Routes>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
