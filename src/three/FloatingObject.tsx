import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import type { AnimationQuality } from '../types/portfolio';
import { PERSONAL_INFO } from '../data/personal';

interface FloatingObjectProps {
  quality: AnimationQuality;
}

export const FloatingObject: React.FC<FloatingObjectProps> = ({ quality }) => {
  const portraitGroupRef = useRef<THREE.Group>(null);
  const cageRef = useRef<THREE.Mesh>(null);
  const ringOneRef = useRef<THREE.Mesh>(null);
  const ringTwoRef = useRef<THREE.Mesh>(null);
  const satellitesRef = useRef<THREE.Group>(null);

  const portraitSrc = PERSONAL_INFO.profileImageUrl ?? '/images/profile.jpg';
  const rawTexture = useTexture(portraitSrc);

  // Clone and configure UV crop (1500x2000 -> 3:4) to center portrait with 1:1 pixel ratio
  const portraitTexture = useMemo(() => {
    const tex = rawTexture.clone();
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.repeat.set(0.44, 0.33);
    tex.offset.set(0.245, 0.32);
    tex.needsUpdate = true;
    return tex;
  }, [rawTexture]);

  useEffect(() => {
    return () => {
      portraitTexture.dispose();
    };
  }, [portraitTexture]);

  const satellitePositions = useMemo(
    () => [
      new THREE.Vector3(2.15, 0.75, -0.35),
      new THREE.Vector3(-2.05, -0.8, 0.55),
      new THREE.Vector3(0.4, 2.05, 0.75),
      new THREE.Vector3(-0.65, -1.95, -0.65),
    ],
    [],
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const pointerX = state.pointer.x;
    const pointerY = state.pointer.y;

    // Tilt the 3D portrait medallion smoothly toward cursor while keeping face heroically visible
    if (portraitGroupRef.current) {
      const swayY = quality === 'reduced' ? 0 : Math.sin(t * 0.55) * 0.1;
      const swayX = quality === 'reduced' ? 0 : Math.cos(t * 0.45) * 0.05;
      const targetRotY = THREE.MathUtils.clamp(pointerX * 0.42, -0.45, 0.45) + swayY;
      const targetRotX = THREE.MathUtils.clamp(-pointerY * 0.28, -0.3, 0.3) + swayX;

      portraitGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        portraitGroupRef.current.rotation.y,
        targetRotY,
        0.06,
      );
      portraitGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        portraitGroupRef.current.rotation.x,
        targetRotX,
        0.06,
      );
    }

    if (cageRef.current && quality !== 'reduced') {
      cageRef.current.rotation.y -= delta * 0.16;
      cageRef.current.rotation.x += delta * 0.08;
    }

    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += delta * (quality === 'reduced' ? 0.05 : 0.32);
    }

    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.x -= delta * (quality === 'reduced' ? 0.04 : 0.24);
    }

    if (satellitesRef.current && quality !== 'reduced') {
      satellitesRef.current.rotation.y = -t * 0.22;
    }
  });

  const ringSegments = quality === 'high' ? 120 : 72;

  return (
    <Float
      speed={quality === 'reduced' ? 0.4 : 1.5}
      rotationIntensity={quality === 'reduced' ? 0.08 : 0.2}
      floatIntensity={quality === 'reduced' ? 0.15 : 0.5}
    >
      <group>
        {/* 3D Portrait Medallion (tracks mouse parallax) */}
        <group ref={portraitGroupRef}>
          {/* Solid Brushed-Metal Medallion Housing */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[1.18, 1.18, 0.14, 64]} />
            <meshPhysicalMaterial
              color="#141418"
              metalness={0.9}
              roughness={0.22}
              clearcoat={1}
              clearcoatRoughness={0.15}
            />
          </mesh>

          {/* Outer Beveled Titanium Bezel */}
          <mesh>
            <torusGeometry args={[1.18, 0.048, 24, 96]} />
            <meshPhysicalMaterial
              color="#22222a"
              metalness={0.92}
              roughness={0.18}
              clearcoat={1}
              iridescence={0.65}
              iridescenceIOR={1.3}
            />
          </mesh>

          {/* Subtle Glowing Accent Halo Rim */}
          <mesh position={[0, 0, 0.072]}>
            <ringGeometry args={[1.11, 1.145, 96]} />
            <meshStandardMaterial
              color="#FF6B35"
              emissive="#FF6B35"
              emissiveIntensity={1.15}
              roughness={0.25}
              metalness={0.7}
            />
          </mesh>

          {/* High-Res Cropped Portrait Disc */}
          <mesh position={[0, 0, 0.075]}>
            <circleGeometry args={[1.12, 64]} />
            <meshBasicMaterial map={portraitTexture} toneMapped={false} />
          </mesh>

          {/* Subtle Protective Glass Sheen Lens */}
          <mesh position={[0, 0, 0.076]} scale={[1, 1, 0.06]}>
            <sphereGeometry args={[1.11, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshPhysicalMaterial
              color="#ffffff"
              transparent
              opacity={0.11}
              roughness={0.05}
              metalness={0.1}
              clearcoat={1}
              clearcoatRoughness={0.05}
              reflectivity={0.9}
              depthWrite={false}
            />
          </mesh>

          {/* Back Plate (when rotated strongly) */}
          <mesh position={[0, 0, -0.075]} rotation={[0, Math.PI, 0]}>
            <circleGeometry args={[1.12, 64]} />
            <meshStandardMaterial
              color="#101014"
              metalness={0.85}
              roughness={0.3}
              emissive="#A855F7"
              emissiveIntensity={0.08}
            />
          </mesh>
        </group>

        {/* Glassy Outer Geometric Wireframe Cage */}
        <mesh ref={cageRef} scale={1.48}>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshStandardMaterial
            color="#A855F7"
            wireframe
            transparent
            opacity={0.3}
            emissive="#A855F7"
            emissiveIntensity={0.55}
          />
        </mesh>

        {/* Primary Glowing Orange Orbital Ring */}
        <mesh ref={ringOneRef} rotation={[Math.PI / 2.6, 0.35, 0]}>
          <torusGeometry args={[1.86, 0.022, 16, ringSegments]} />
          <meshStandardMaterial
            color="#FF6B35"
            emissive="#FF6B35"
            emissiveIntensity={1.6}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>

        {/* Secondary Glowing Violet Orbital Ring */}
        <mesh ref={ringTwoRef} rotation={[-Math.PI / 3.2, -0.5, 0.4]}>
          <torusGeometry args={[2.14, 0.016, 16, ringSegments]} />
          <meshStandardMaterial
            color="#A855F7"
            emissive="#A855F7"
            emissiveIntensity={1.3}
            roughness={0.25}
            metalness={0.8}
          />
        </mesh>

        {/* Orbiting Satellites */}
        <group ref={satellitesRef}>
          {satellitePositions.map((pos, idx) => (
            <mesh key={idx} position={pos}>
              <octahedronGeometry args={[0.11, 0]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? '#FF6B35' : '#A855F7'}
                emissive={idx % 2 === 0 ? '#FF6B35' : '#A855F7'}
                emissiveIntensity={1.4}
                metalness={0.7}
                roughness={0.2}
              />
            </mesh>
          ))}
        </group>
      </group>
    </Float>
  );
};
