import React from 'react';
import { 
  Route,
  Switch,
  BrowserRouter as Router
 } from 'react-router-dom';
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
          <Switch>
            <Route path="/projects/blu360" >
              <Nav route='' />
              <Blu360 />
            </Route>
            <Route path="/projects/what_the_help" >
              <Nav route='' />
              <WhatTheHelp />
            </Route>
            <Route path="/design_gallery" >
              <Nav route='' />
              <DesignGallery />
            </Route>
            <Route exact path="/" >
              <Nav route='home' />
              <LandingPage />
            </Route>
            <Route>
              <Nav route='' />
              <NotFound />
            </Route>
          </Switch>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
