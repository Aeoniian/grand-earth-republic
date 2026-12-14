import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';

function HarmonyGlobeMesh({ activeSector }) {
  const groupRef = useRef(null);
  const satRef = useRef(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.22;
      groupRef.current.rotation.x = Math.sin(t * 0.35) * 0.12 + state.pointer.y * 0.25;
      groupRef.current.rotation.z = state.pointer.x * -0.15;
    }
    if (satRef.current) {
      satRef.current.rotation.y = -t * 0.75;
    }
  });

  const accentColor = activeSector === 'equilibrium' ? '#e5c675' : '#34a87d';

  return React.createElement(
    'group',
    { ref: groupRef },
    // Core Biosphere Sphere
    React.createElement(
      'mesh',
      null,
      React.createElement('icosahedronGeometry', { args: [1.35, 3] }),
      React.createElement('meshStandardMaterial', {
        color: '#153c2e',
        roughness: 0.45,
        metalness: 0.25,
      })
    ),
    // Sovereign Civic Grid Wireframe
    React.createElement(
      'mesh',
      { scale: 1.018 },
      React.createElement('icosahedronGeometry', { args: [1.35, 2] }),
      React.createElement('meshBasicMaterial', {
        color: accentColor,
        wireframe: true,
        transparent: true,
        opacity: 0.38,
      })
    ),
    // Orbital Harmony Ring 1
    React.createElement(
      'mesh',
      { rotation: [Math.PI / 2.6, 0.3, 0] },
      React.createElement('torusGeometry', { args: [1.85, 0.016, 16, 100] }),
      React.createElement('meshBasicMaterial', {
        color: '#c89d3c',
        transparent: true,
        opacity: 0.75,
      })
    ),
    // Orbital Harmony Ring 2
    React.createElement(
      'mesh',
      { rotation: [-Math.PI / 3.2, -0.4, 0.2] },
      React.createElement('torusGeometry', { args: [2.08, 0.01, 16, 100] }),
      React.createElement('meshBasicMaterial', {
        color: '#f4f1ea',
        transparent: true,
        opacity: 0.35,
      })
    ),
    // Orbital Equilibrium Satellites
    React.createElement(
      'group',
      { ref: satRef },
      React.createElement(
        'mesh',
        { position: [1.85, 0.15, 0] },
        React.createElement('octahedronGeometry', { args: [0.09, 0] }),
        React.createElement('meshStandardMaterial', {
          color: '#e5c675',
          emissive: '#c89d3c',
          emissiveIntensity: 0.85,
        })
      ),
      React.createElement(
        'mesh',
        { position: [-1.45, 0.95, 0.85] },
        React.createElement('octahedronGeometry', { args: [0.07, 0] }),
        React.createElement('meshStandardMaterial', {
          color: '#f4f1ea',
          emissive: '#34a87d',
          emissiveIntensity: 0.7,
        })
      )
    )
  );
}

/**
 * Interactive 3D Planetary Harmony Monitor built with @react-three/fiber.
 */
export function PlanetaryGlobe({ activeSector }) {
  return React.createElement(
    'div',
    { className: 'globe-canvas-wrap' },
    React.createElement(
      Canvas,
      { camera: { position: [0, 0, 4.6], fov: 42 }, dpr: [1, 2] },
      React.createElement('ambientLight', { intensity: 0.65 }),
      React.createElement('directionalLight', {
        position: [5, 4, 5],
        intensity: 1.4,
        color: '#fff4d4',
      }),
      React.createElement('pointLight', {
        position: [-4, -3, 2],
        intensity: 0.7,
        color: '#34a87d',
      }),
      React.createElement(HarmonyGlobeMesh, { activeSector })
    )
  );
}
