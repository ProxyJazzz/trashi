import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import '../styles/ImpactSimulation.css';

const ImpactSimulation = ({ asteroid, onClose }) => {
  const mountRef = useRef(null);
  const [impactData, setImpactData] = useState(null);
  const [animationPhase, setAnimationPhase] = useState('approach');

  useEffect(() => {
    const diameter = asteroid.diameter_m || 100;
    const velocity = parseFloat(asteroid.velocity_kmh) || 50000;
    
    // Impact calculations
    const impactEnergy = 0.5 * (diameter ** 3) * (velocity / 3600) ** 2 / 1e9; // Simplified
    const craterRadius = Math.min(diameter * 20, 50000); // meters
    const blastRadius = craterRadius * 3;
    const affectedArea = Math.PI * (blastRadius / 1000) ** 2; // km²
    const populationDensity = 50; // avg per km²
    const affectedPopulation = Math.floor(affectedArea * populationDensity);
    
    setImpactData({
      energy: impactEnergy.toFixed(2),
      craterRadius: (craterRadius / 1000).toFixed(1),
      blastRadius: (blastRadius / 1000).toFixed(1),
      affectedArea: affectedArea.toFixed(0),
      affectedPopulation: affectedPopulation.toLocaleString()
    });

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 650 / 450, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    
    renderer.setSize(650, 450);
    mountRef.current.appendChild(renderer.domElement);

    // Earth
    const earthGeometry = new THREE.SphereGeometry(5, 32, 32);
    const earthMaterial = new THREE.MeshPhongMaterial({
      color: 0x2233ff,
      emissive: 0x112244
    });
    const earth = new THREE.Mesh(earthGeometry, earthMaterial);
    scene.add(earth);

    // Atmosphere
    const atmosphereGeometry = new THREE.SphereGeometry(5.3, 32, 32);
    const atmosphereMaterial = new THREE.MeshBasicMaterial({
      color: 0x4488ff,
      transparent: true,
      opacity: 0.2
    });
    const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
    scene.add(atmosphere);

    // Asteroid
    const asteroidSize = Math.min(diameter / 100, 1);
    const asteroidGeometry = new THREE.SphereGeometry(asteroidSize, 16, 16);
    const asteroidMaterial = new THREE.MeshPhongMaterial({ color: 0x8B4513 });
    const asteroidMesh = new THREE.Mesh(asteroidGeometry, asteroidMaterial);
    asteroidMesh.position.set(0, 15, 0);
    scene.add(asteroidMesh);

    // Impact flash
    const flashGeometry = new THREE.SphereGeometry(0.5, 16, 16);
    const flashMaterial = new THREE.MeshBasicMaterial({
      color: 0xffaa00,
      transparent: true,
      opacity: 0
    });
    const flash = new THREE.Mesh(flashGeometry, flashMaterial);
    flash.position.set(0, 5, 0);
    scene.add(flash);

    // Shockwave
    const shockwaveGeometry = new THREE.RingGeometry(0.1, 0.2, 32);
    const shockwaveMaterial = new THREE.MeshBasicMaterial({
      color: 0xff4400,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide
    });
    const shockwave = new THREE.Mesh(shockwaveGeometry, shockwaveMaterial);
    shockwave.position.set(0, 5, 0);
    shockwave.rotation.x = Math.PI / 2;
    scene.add(shockwave);

    // Lights
    const ambientLight = new THREE.AmbientLight(0x404040);
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(10, 10, 10);
    scene.add(directionalLight);

    camera.position.z = 15;

    let time = 0;
    const animate = () => {
      requestAnimationFrame(animate);
      time += 0.016;

      earth.rotation.y += 0.001;

      // Approach phase (0-3s)
      if (time < 3) {
        asteroidMesh.position.y = 15 - (time / 3) * 10;
        setAnimationPhase('approach');
      }
      // Impact phase (3-4s)
      else if (time < 4) {
        const impactTime = time - 3;
        asteroidMesh.visible = false;
        flash.material.opacity = 1 - impactTime;
        flash.scale.set(1 + impactTime * 5, 1 + impactTime * 5, 1 + impactTime * 5);
        setAnimationPhase('impact');
      }
      // Shockwave phase (4-7s)
      else if (time < 7) {
        const shockTime = time - 4;
        flash.material.opacity = 0;
        shockwave.material.opacity = Math.max(0, 0.8 - shockTime / 3);
        shockwave.scale.set(1 + shockTime * 3, 1 + shockTime * 3, 1);
        setAnimationPhase('shockwave');
      }
      // Aftermath (7s+)
      else {
        shockwave.material.opacity = 0;
        setAnimationPhase('aftermath');
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      mountRef.current?.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, [asteroid]);

  return (
    <div className="impact-modal-overlay" onClick={onClose}>
      <div className="impact-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="impact-close-btn" onClick={onClose}>×</button>
        
        <h2 className="impact-title">IMPACT SIMULATION</h2>
        <p className="impact-subtitle">{asteroid.name}</p>

        <div className="impact-container">
          <div ref={mountRef} className="impact-canvas"></div>
          
          <div className="impact-stats">
            <div className="impact-phase">
              <span className="phase-label">PHASE:</span>
              <span className="phase-value">{animationPhase.toUpperCase()}</span>
            </div>

            {impactData && (
              <>
                <div className="impact-stat-item">
                  <span className="stat-label">IMPACT ENERGY</span>
                  <span className="stat-value">{impactData.energy} MEGATONS</span>
                </div>
                <div className="impact-stat-item">
                  <span className="stat-label">CRATER RADIUS</span>
                  <span className="stat-value">{impactData.craterRadius} KM</span>
                </div>
                <div className="impact-stat-item">
                  <span className="stat-label">BLAST RADIUS</span>
                  <span className="stat-value">{impactData.blastRadius} KM</span>
                </div>
                <div className="impact-stat-item">
                  <span className="stat-label">AFFECTED AREA</span>
                  <span className="stat-value">{impactData.affectedArea} KM²</span>
                </div>
                <div className="impact-stat-item critical">
                  <span className="stat-label">ESTIMATED CASUALTIES</span>
                  <span className="stat-value">{impactData.affectedPopulation}</span>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="impact-warning">
          ⚠️ SIMULATION BASED ON ASTEROID SIZE: {(asteroid.diameter_m || 100).toFixed(0)}M DIAMETER
        </div>
      </div>
    </div>
  );
};

export default ImpactSimulation;
