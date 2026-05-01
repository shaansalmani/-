import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, PerspectiveCamera, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

const FloatingMedicalObjects = ({ theme }) => {
  const isDark = theme === 'dark';
  const color1 = isDark ? '#38bdf8' : '#0ea5e9';
  const color2 = isDark ? '#67e8f9' : '#22d3ee';
  const color3 = isDark ? '#cbd5e1' : '#ffffff';

  return (
    <>
      {/* Abstract Medical Cross */}
      <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
        <mesh position={[-4, 2, -5]} rotation={[Math.PI / 4, Math.PI / 4, 0]}>
          <boxGeometry args={[1.5, 0.4, 0.4]} />
          <meshStandardMaterial color={color1} roughness={0.2} metalness={0.8} />
        </mesh>
        <mesh position={[-4, 2, -5]} rotation={[Math.PI / 4, Math.PI / 4, 0]}>
          <boxGeometry args={[0.4, 1.5, 0.4]} />
          <meshStandardMaterial color={color1} roughness={0.2} metalness={0.8} />
        </mesh>
      </Float>

      {/* Pill 1 */}
      <Float speed={1.5} rotationIntensity={2} floatIntensity={1.5}>
        <group position={[4, 3, -6]}>
          <mesh position={[0, 0.4, 0]}>
            <cylinderGeometry args={[0.3, 0.3, 0.8, 32]} />
            <meshStandardMaterial color={color2} roughness={0.3} metalness={0.5} />
          </mesh>
          <mesh position={[0, 0.8, 0]}>
             <sphereGeometry args={[0.3, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
             <meshStandardMaterial color={color2} roughness={0.3} metalness={0.5} />
          </mesh>
          <mesh position={[0, 0, 0]}>
             <cylinderGeometry args={[0.3, 0.3, 0.8, 32]} />
             <meshStandardMaterial color={color3} roughness={0.3} metalness={0.5} />
          </mesh>
          <mesh position={[0, -0.4, 0]} rotation={[Math.PI, 0, 0]}>
             <sphereGeometry args={[0.3, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
             <meshStandardMaterial color={color3} roughness={0.3} metalness={0.5} />
          </mesh>
        </group>
      </Float>

      {/* Abstract DNA/Sphere */}
      <Float speed={2.5} rotationIntensity={1} floatIntensity={2}>
        <mesh position={[-5, -2, -4]}>
          <torusGeometry args={[1, 0.3, 16, 32]} />
          <meshStandardMaterial color={color1} roughness={0.1} metalness={0.9} transparent opacity={0.8} />
        </mesh>
      </Float>

      {/* Syringe/Cylinder abstract */}
      <Float speed={1.8} rotationIntensity={1.2} floatIntensity={1.8}>
        <mesh position={[5, -1, -5]} rotation={[0, 0, Math.PI / 4]}>
          <capsuleGeometry args={[0.2, 1.5, 4, 16]} />
          <meshStandardMaterial color={color2} roughness={0.2} metalness={0.8} />
        </mesh>
      </Float>
    </>
  );
};

const MouseParallax = () => {
  const { camera, mouse } = useFrame((state) => {
    camera.position.x += (state.mouse.x * 2 - camera.position.x) * 0.02;
    camera.position.y += (state.mouse.y * 2 - camera.position.y) * 0.02;
    camera.lookAt(0, 0, 0);
  });
  return null;
};

const Scene = ({ theme }) => {
  return (
    <Canvas>
      <React.Suspense fallback={null}>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />
        <ambientLight intensity={theme === 'dark' ? 0.2 : 0.8} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} color="#ffffff" />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#0ea5e9" />
        
        <FloatingMedicalObjects theme={theme} />
        
        <MouseParallax />
        
        <ContactShadows position={[0, -3, 0]} opacity={0.4} scale={20} blur={2} far={4} color={theme === 'dark' ? '#000' : '#888'} />
      </React.Suspense>
    </Canvas>
  );
};

export default Scene;
