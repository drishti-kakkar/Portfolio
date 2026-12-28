import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const Hero3DCanvas = ({ theme = 'light' }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 18;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Group for objects
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // Colors based on theme - Enhanced for professional white theme
    const isLight = theme === 'light';
    const mainColor = isLight ? 0x4f46e5 : 0x818cf8; // Rich Indigo
    const secondaryColor = isLight ? 0x0284c7 : 0x38bdf8; // Professional Cyan
    const accentColor = isLight ? 0xd946ef : 0xc084fc; // Premium Pink
    const particleColor = isLight ? 0x4338ca : 0x93c5fd; // Deep Indigo

    // Set background color based on theme for better contrast
    scene.background = new THREE.Color(isLight ? 0xf8fafc : 0x0f172a);

    // 1. Central Hero Geometry — Interactive Glass Torus Knot
    const torusGeometry = new THREE.TorusKnotGeometry(3.5, 0.9, 128, 32);
    const torusMaterial = new THREE.MeshPhysicalMaterial({
      color: mainColor,
      roughness: 0.15,
      metalness: 0.2,
      transmission: 0.6, // Glass transparency effect
      ior: 1.5,
      reflectivity: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      wireframe: false,
    });
    const torusKnot = new THREE.Mesh(torusGeometry, torusMaterial);
    torusKnot.position.set(4, 0.5, 0);
    mainGroup.add(torusKnot);

    // Wireframe overlay on Torus Knot for high-tech vibe
    const wireframeMaterial = new THREE.MeshBasicMaterial({
      color: secondaryColor,
      wireframe: true,
      transparent: true,
      opacity: 0.25,
    });
    const wireframeMesh = new THREE.Mesh(torusGeometry, wireframeMaterial);
    wireframeMesh.scale.set(1.02, 1.02, 1.02);
    torusKnot.add(wireframeMesh);

    // 2. Floating Satellites (Icosahedrons & Cubes)
    const floatingShapes = [];
    const geometries = [
      new THREE.IcosahedronGeometry(1.2, 0),
      new THREE.OctahedronGeometry(1.0, 0),
      new THREE.TetrahedronGeometry(1.1, 0),
      new THREE.DodecahedronGeometry(0.9, 0),
    ];

    const shapeMaterials = [
      new THREE.MeshStandardMaterial({ color: secondaryColor, roughness: 0.2, metalness: 0.8 }),
      new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.3, metalness: 0.6 }),
      new THREE.MeshStandardMaterial({ color: mainColor, roughness: 0.1, metalness: 0.9 }),
    ];

    const numShapes = 7;
    for (let i = 0; i < numShapes; i++) {
      const geom = geometries[i % geometries.length];
      const mat = shapeMaterials[i % shapeMaterials.length];
      const mesh = new THREE.Mesh(geom, mat);

      // Distribute in 3D space
      const radius = 7 + Math.random() * 4;
      const angle = (i / numShapes) * Math.PI * 2;
      const yOffset = (Math.random() - 0.5) * 6;

      mesh.position.set(
        torusKnot.position.x + Math.cos(angle) * radius,
        yOffset,
        Math.sin(angle) * radius - 2
      );

      mesh.userData = {
        rotSpeedX: (Math.random() - 0.5) * 0.02,
        rotSpeedY: (Math.random() - 0.5) * 0.02,
        initialY: yOffset,
        floatSpeed: 0.0015 + Math.random() * 0.002,
        floatOffset: Math.random() * Math.PI * 2,
      };

      floatingShapes.push(mesh);
      mainGroup.add(mesh);
    }

    // 3. Particle Starfield / Constellation
    const particleCount = 220;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSizes = new Float32Array(particleCount);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 45;
      particlePositions[i + 1] = (Math.random() - 0.5) * 35;
      particlePositions[i + 2] = (Math.random() - 0.5) * 25 - 5;
      particleSizes[i / 3] = Math.random() * 3 + 1;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    const particleMaterial = new THREE.PointsMaterial({
      color: particleColor,
      size: 0.12,
      transparent: true,
      opacity: isLight ? 0.6 : 0.8,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // 4. Lighting System
    const ambientLight = new THREE.AmbientLight(0xffffff, isLight ? 1.2 : 0.8);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x6366f1, 3, 50);
    pointLight1.position.set(10, 10, 10);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x06b6d4, 2.5, 50);
    pointLight2.position.set(-10, -10, 10);
    scene.add(pointLight2);

    const directionalLight = new THREE.DirectionalLight(0xffffff, isLight ? 1.5 : 1.0);
    directionalLight.position.set(5, 12, 15);
    scene.add(directionalLight);

    // Mouse Interaction Physics
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    // Add ambient light for soft fill lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, isLight ? 0.6 : 0.4);
    scene.add(ambientLight);

    const handleMouseMove = (event) => {
      const windowHalfX = window.innerWidth / 2;
      const windowHalfY = window.innerHeight / 2;
      targetMouseX = (event.clientX - windowHalfX) * 0.0008;
      targetMouseY = (event.clientY - windowHalfY) * 0.0008;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse lerp
      currentMouseX += (targetMouseX - currentMouseX) * 0.05;
      currentMouseY += (targetMouseY - currentMouseY) * 0.05;

      // Group subtle movement
      mainGroup.rotation.y = currentMouseX * 1.5;
      mainGroup.rotation.x = currentMouseY * 1.5;

      // Rotate Main Torus Knot
      torusKnot.rotation.x = elapsedTime * 0.3;
      torusKnot.rotation.y = elapsedTime * 0.4;

      // Animate floating satellites
      floatingShapes.forEach((shape) => {
        shape.rotation.x += shape.userData.rotSpeedX;
        shape.rotation.y += shape.userData.rotSpeedY;
        shape.position.y =
          shape.userData.initialY +
          Math.sin(elapsedTime * 2 + shape.userData.floatOffset) * 0.4;
      });

      // Slowly rotate particle field
      particles.rotation.y = elapsedTime * 0.03;
      particles.rotation.x = elapsedTime * 0.015;

      renderer.render(scene, camera);
    };

    animate();

    // Clean up
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      torusGeometry.dispose();
      torusMaterial.dispose();
      wireframeMaterial.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
    };
  }, [theme]);

  return (
    <div
      ref={mountRef}
      className="hero-3d-container"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
        overflow: 'hidden',
      }}
    />
  );
};

export default Hero3DCanvas;
