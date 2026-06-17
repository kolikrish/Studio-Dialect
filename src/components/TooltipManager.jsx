import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const TooltipManager = ({ hoveredMesh, tooltipRef }) => {
  const vector = useRef(new THREE.Vector3());

  useFrame(({ camera, size }) => {
    if (!hoveredMesh || !tooltipRef.current) {
      if (tooltipRef.current) {
        tooltipRef.current.style.opacity = '0';
        tooltipRef.current.classList.remove('active');
      }
      return;
    }

    hoveredMesh.getWorldPosition(vector.current);
    vector.current.project(camera);

    const x = (vector.current.x * 0.5 + 0.5) * size.width;
    const y = -(vector.current.y * 0.5 - 0.5) * size.height;

    tooltipRef.current.style.left = `${x}px`;
    tooltipRef.current.style.top = `${y}px`;
    tooltipRef.current.style.transform = `translate(-50%, -50%)`;
    tooltipRef.current.style.opacity = '1';
    tooltipRef.current.classList.add('active');
  });

  return null;
};
