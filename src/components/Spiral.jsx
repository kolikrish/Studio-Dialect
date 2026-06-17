import React, { useMemo, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import { CONFIG, TITLES } from '../config';
import vertexShader from '../shaders/vertexShader.glsl';
import fragmentShader from '../shaders/fragmentShader.glsl';

// Pre-calculate spiral layout
const calculateSpiralLayout = () => {
  const totalTiles = Math.floor(CONFIG.tilesPerRevolution * CONFIG.revolutions);
  const angleStep = (Math.PI * 2) / CONFIG.tilesPerRevolution;
  const tileEdgesY = [0];

  for (let i = 0; i < totalTiles; i++) {
    const progress = i / totalTiles;
    const radius =
      CONFIG.startRadius + (CONFIG.endRadius - CONFIG.startRadius) * progress;
    const arcWidth = (2 * Math.PI * radius) / CONFIG.tilesPerRevolution;
    const tileHeight = arcWidth * CONFIG.tileHeightRatio;

    tileEdgesY.push(
      tileEdgesY[i] - (tileHeight + CONFIG.spiralGap) / CONFIG.tilesPerRevolution,
    );
  }

  const spiralHeight = Math.abs(tileEdgesY[totalTiles]);

  return { totalTiles, angleStep, tileEdgesY, spiralHeight };
};

const SpiralTile = ({ 
  index, 
  texture, 
  angleStep, 
  tileEdgesY, 
  totalTiles,
  setHoveredTitle,
  setHoveredMesh
}) => {
  const meshRef = useRef();
  
  const { geometry, centerY } = useMemo(() => {
    const progress = index / totalTiles;
    const radius = CONFIG.startRadius + (CONFIG.endRadius - CONFIG.startRadius) * progress;
    const arcWidth = (2 * Math.PI * radius) / CONFIG.tilesPerRevolution;
    const tileHeight = arcWidth * CONFIG.tileHeightRatio;
    const tileAngle = arcWidth / radius + CONFIG.tileOverlap;

    const centerY = (tileEdgesY[index] + tileEdgesY[index + 1]) / 2;
    const slope = tileEdgesY[index + 1] - tileEdgesY[index];

    const positions = [];
    const uvCoords = [];
    const indices = [];
    const segments = CONFIG.tileSegments;

    for (let row = 0; row <= 1; row++) {
      for (let col = 0; col <= segments; col++) {
        const angle = (col / segments - 0.5) * tileAngle;
        positions.push(
          Math.sin(angle) * radius,
          (row - 0.5) * tileHeight + (col / segments - 0.5) * slope,
          Math.cos(angle) * radius,
        );
        uvCoords.push(col / segments, row);
      }
    }

    for (let col = 0; col < segments; col++) {
      const current = col;
      const below = current + segments + 1;
      indices.push(current, below, current + 1, below, below + 1, current + 1);
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geom.setAttribute("uv", new THREE.Float32BufferAttribute(uvCoords, 2));
    geom.setIndex(indices);
    geom.computeVertexNormals();

    return { geometry: geom, centerY };
  }, [index, tileEdgesY, totalTiles]);

  const uniforms = useMemo(() => ({
    uMap: { value: texture },
    uCameraPosition: { value: new THREE.Vector3() },
  }), [texture]);

  // Handle interaction animation
  const targetZ = useRef(0);
  const currentZ = useRef(0);

  useFrame(({ camera }) => {
    uniforms.uCameraPosition.value.copy(camera.position);

    if (meshRef.current) {
      currentZ.current += (targetZ.current - currentZ.current) * 0.1;
      meshRef.current.position.z = currentZ.current;
      meshRef.current.scale.setScalar(1 + currentZ.current * 0.05);
    }
  });

  const title = TITLES[index % TITLES.length];

  const handlePointerOver = (e) => {
    e.stopPropagation();
    targetZ.current = 0.8;
    setHoveredTitle(title);
    setHoveredMesh(meshRef.current);
  };

  const handlePointerOut = (e) => {
    e.stopPropagation();
    targetZ.current = 0;
    setHoveredTitle(null);
    setHoveredMesh(null);
  };

  return (
    <group rotation-y={index * angleStep}>
      <mesh 
        ref={meshRef}
        geometry={geometry} 
        position-y={centerY}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <shaderMaterial
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
};

export const Spiral = React.forwardRef(({ setHoveredTitle, setHoveredMesh, setSpiralHeight }, ref) => {
  const { totalTiles, angleStep, tileEdgesY, spiralHeight } = useMemo(() => calculateSpiralLayout(), []);
  
  useEffect(() => {
    if (setSpiralHeight) setSpiralHeight(spiralHeight);
  }, [spiralHeight, setSpiralHeight]);

  // Load all textures
  const texturePaths = Array.from({ length: CONFIG.totalImages }, (_, i) => `/images/img${i + 1}.webp`);
  const textures = useTexture(texturePaths);

  // Setup texture filters
  const { gl } = useThree();
  useEffect(() => {
    textures.forEach(t => {
      t.minFilter = THREE.LinearMipmapLinearFilter;
      t.anisotropy = gl.capabilities.getMaxAnisotropy();
    });
  }, [textures, gl]);

  const tiles = Array.from({ length: totalTiles }, (_, i) => i);

  return (
    <group ref={ref}>
      {tiles.map((index) => (
        <SpiralTile
          key={index}
          index={index}
          texture={textures[index % CONFIG.totalImages]}
          angleStep={angleStep}
          tileEdgesY={tileEdgesY}
          totalTiles={totalTiles}
          setHoveredTitle={setHoveredTitle}
          setHoveredMesh={setHoveredMesh}
        />
      ))}
    </group>
  );
});
