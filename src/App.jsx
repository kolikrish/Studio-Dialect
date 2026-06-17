import React, { useEffect, useState, useRef } from 'react';
import Lenis from 'lenis';
import { Scene } from './components/Scene';
import { HeroUI } from './components/HeroUI';
import { About } from './components/About';
import Navbar from './components/Navbar';

function App() {
  const [lenis, setLenis] = useState(null);
  const [hoveredTitle, setHoveredTitle] = useState(null);
  const [hoveredMesh, setHoveredMesh] = useState(null);
  const tooltipRef = useRef(null);

  useEffect(() => {
    const lenisInstance = new Lenis({ autoRaf: true });
    setLenis(lenisInstance);

    return () => {
      lenisInstance.destroy();
    };
  }, []);

  return (
    <div id="app">
      <Navbar />
      <HeroUI hoveredTitle={hoveredTitle} tooltipRef={tooltipRef}>
        <Scene 
          setHoveredTitle={setHoveredTitle} 
          setHoveredMesh={setHoveredMesh}
          hoveredMesh={hoveredMesh}
          tooltipRef={tooltipRef}
          lenis={lenis} 
        />
      </HeroUI>
      <About />
    </div>
  );
}

export default App;