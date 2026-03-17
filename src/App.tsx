import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import VisitorInfo from './components/VisitorInfo';
import About from './components/About';
import Sermons from './components/Sermons';
import Ministries from './components/Ministries';
import Events from './components/Events';
import Giving from './components/Giving';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white selection:bg-blue-100 selection:text-blue-600">
      <Navbar />
      <main>
        <Hero />
        <VisitorInfo />
        <About />
        <Sermons />
        <Ministries />
        <Events />
        <Giving />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;