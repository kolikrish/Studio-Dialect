/*eslint-disable */

import { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Spiral } from './Spiral';
import { CONFIG } from '../config';
import * as THREE from 'three';
import Lenis from 'lenis';
import { TooltipManager } from './TooltipManager';

const CameraController = ({ spiralRef, spiralHeight, lenis }) => {
  const smoothX = useRef(0);
  const smoothY = useRef(0);
  const spinVelocity = useRef(0);
  const mouse = useRef({ x: 0, y: 0 });

  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    if (!lenis) return;
    const onScroll = (e) => {
      spinVelocity.current = e.velocity * CONFIG.scrollRotationMultiplier;
    };
    lenis.on('scroll', onScroll);
    return () => lenis.off('scroll', onScroll);
  }, [lenis]);

  useFrame(({ camera }) => {
    const scrollY = window.scrollY;
    
    if (spiralHeight) {
      const scrollProgress = Math.min(
        scrollY / (window.innerHeight * CONFIG.scrollMultiplier),
        1
      );

      camera.position.y +=
        (-(scrollProgress * spiralHeight * CONFIG.cameraYMultiplier) - camera.position.y) *
        CONFIG.cameraSmoothing;
    }

    if (spiralRef.current) {
      if (!isMobile) {
        smoothX.current += (mouse.current.x - smoothX.current) * 0.02;
        smoothY.current += (mouse.current.y - smoothY.current) * 0.02;
        
        spiralRef.current.rotation.x = smoothY.current * CONFIG.parallaxStrength;
        spiralRef.current.rotation.z = -smoothX.current * CONFIG.parallaxStrength * 0.3;
      }

      spiralRef.current.rotation.y += CONFIG.baseRotationSpeed + spinVelocity.current;
      spinVelocity.current *= CONFIG.rotationDecay;
    }
  });

  return null;
};

export const Scene = ({ setHoveredTitle, setHoveredMesh, lenis, hoveredMesh, tooltipRef }) => {
  const spiralRef = useRef();
  const [spiralHeight, setSpiralHeight] = useState(0);

  return (
    <Canvas
      camera={{ position: [0, 0, CONFIG.cameraZ], fov: 75 }}
      gl={{ antialias: true, alpha: true, pixelRatio: Math.min(window.devicePixelRatio, 2) }}
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 5, pointerEvents: 'auto' }}
    >
      <CameraController spiralRef={spiralRef} spiralHeight={spiralHeight} lenis={lenis} />
      <TooltipManager hoveredMesh={hoveredMesh} tooltipRef={tooltipRef} />
      <Suspense fallback={null}>
        <Spiral 
          ref={spiralRef} 
          setHoveredTitle={setHoveredTitle} 
          setHoveredMesh={setHoveredMesh}
          setSpiralHeight={setSpiralHeight}
        />
      </Suspense>
    </Canvas>
  );
};
