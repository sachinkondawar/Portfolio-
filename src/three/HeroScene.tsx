import React, { Component, Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { FloatingObject } from './FloatingObject';
import { ParticleBackground } from './ParticleBackground';
import { useSettings } from '../context/SettingsContext';
import { isWebGLAvailable } from '../utils/webgl';

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<{ children: React.ReactNode; fallback: React.ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

const WebGLFallback: React.FC = () => (
  <div
    className="relative flex h-full w-full items-center justify-center"
    aria-label="Sachin Kondawar portrait"
  >
    <div className="relative flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80">
      <div className="absolute inset-0 animate-pulse rounded-full border border-[#FF6B35]/35 bg-gradient-to-tr from-[#FF6B35]/15 via-[#A855F7]/10 to-transparent blur-xl" />
      <div className="absolute inset-4 rounded-full border border-dashed border-[#A855F7]/45" />
      <div className="relative z-10 h-48 w-48 overflow-hidden rounded-full border-2 border-[#FF6B35]/60 bg-[#111111] shadow-[0_0_45px_-10px_rgba(255,107,53,0.45)] sm:h-56 sm:w-56">
        <img
          src="/images/profile.jpg"
          alt="Sachin Kondawar"
          className="h-full w-full scale-150 object-cover object-[47%_46%]"
        />
      </div>
    </div>
  </div>
);

const HeroScene: React.FC = () => {
  const { effectiveQuality, particlesEnabled } = useSettings();
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    setWebglReady(isWebGLAvailable());
  }, []);

  if (!webglReady) {
    return <WebGLFallback />;
  }

  return (
    <CanvasErrorBoundary fallback={<WebGLFallback />}>
      <div className="relative h-full w-full" aria-label="Interactive 3D developer centerpiece">
        <Canvas
          dpr={effectiveQuality === 'high' ? [1, 2] : [1, 1.5]}
          camera={{ position: [0, 0, 6.2], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.45} />
            <directionalLight position={[5, 5, 5]} intensity={1.8} color="#ffffff" />
            <pointLight position={[-4, 2, 3]} intensity={2.2} color="#FF6B35" />
            <pointLight position={[4, -3, -2]} intensity={1.8} color="#A855F7" />

            <Environment resolution={128}>
              <Lightformer
                form="ring"
                intensity={2.2}
                color="#FF6B35"
                scale={[6, 6, 1]}
                position={[-4, 3, 2]}
              />
              <Lightformer
                form="rect"
                intensity={1.6}
                color="#A855F7"
                scale={[6, 2, 1]}
                position={[4, -2, 3]}
              />
            </Environment>

            <FloatingObject quality={effectiveQuality} />
            {particlesEnabled ? <ParticleBackground quality={effectiveQuality} /> : null}
          </Suspense>
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
};

export default HeroScene;
