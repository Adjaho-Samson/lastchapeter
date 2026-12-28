import { Component, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import ParticleField from './ParticleField';
import MemoryFragments3D from './MemoryFragments3D';
import Portal3D from './Portal3D';

function CameraRig({ sceneId, reducedMotion }) {
  const target = useMemo(() => new THREE.Vector3(0, 0, 6.2), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const motion = reducedMotion ? 0.15 : 1;

    if (sceneId === 'arrival') {
      target.set(Math.sin(t * 0.25) * 0.2 * motion, Math.cos(t * 0.2) * 0.12 * motion, 5.4);
    } else if (sceneId === 'countdown') {
      target.set(0, 0, 5.0);
    } else if (sceneId === 'goodbye2026') {
      target.set(Math.sin(t * 0.22) * 0.55 * motion, Math.sin(t * 0.16) * 0.2 * motion, 6.6);
    } else if (sceneId === 'lastChapter') {
      target.set(0, 0, 6.9);
    } else if (sceneId === 'transition') {
      target.set(0, 0, 3.2);
    } else if (sceneId === 'hello2027') {
      target.set(Math.sin(t * 0.18) * 0.35 * motion, 0.1, 5.8);
    } else {
      target.set(0, 0, 6.2);
    }

    state.camera.position.lerp(target, dt * 1.15);
    state.camera.lookAt(0, 0, -2.2);
  });

  return null;
}

function CentralGlow({ sceneId, reducedMotion }) {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const pulse = reducedMotion ? 1 : 1 + Math.sin(t * 1.4) * 0.06;

    const targetScale =
      sceneId === 'arrival'
        ? 0.9 * pulse
        : sceneId === 'hello2027' || sceneId === 'finale'
          ? 1.35 * pulse
          : sceneId === 'lastChapter'
            ? 0.55
            : 0.78 * pulse;

    meshRef.current.scale.lerp(
      { x: targetScale, y: targetScale, z: targetScale },
      dt * 1.5
    );

    const targetColor =
      sceneId === 'hello2027' || sceneId === 'nextChapter' || sceneId === 'finale'
        ? new THREE.Color('#ff9e42')
        : sceneId === 'transition'
          ? new THREE.Color('#ff7900')
          : sceneId === 'lastChapter'
            ? new THREE.Color('#f1eee9')
            : new THREE.Color('#ff7900');

    meshRef.current.material.color.lerp(targetColor, dt * 1.2);
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -4.5]}>
      <sphereGeometry args={[1.15, 32, 32]} />
      <meshBasicMaterial color="#d4a45a" transparent opacity={0.14} />
    </mesh>
  );
}

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <div className="webgl-fallback" aria-hidden="true" />;
    }
    return this.props.children;
  }
}

export default function SceneManager({ sceneId, isMobile, reducedMotion }) {
  const canUseWebGL = useMemo(() => {
    try {
      const canvas = document.createElement('canvas');
      return !!(
        window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
      );
    } catch {
      return false;
    }
  }, []);

  if (!canUseWebGL) {
    return <div className="webgl-fallback" aria-hidden="true" />;
  }

  return (
    <div className="canvas-layer" aria-hidden="true">
      <WebGLErrorBoundary>
        <Canvas
          dpr={isMobile ? [1, 1.5] : [1, 2]}
          camera={{ position: [0, 0, 6.2], fov: 50, near: 0.1, far: 60 }}
          gl={{ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.45} />
          <pointLight
            position={[0, 2, 4]}
            intensity={sceneId === 'hello2027' || sceneId === 'finale' ? 1.9 : 1.15}
            color={sceneId === 'hello2027' || sceneId === 'finale' ? '#ff9e42' : '#ff7900'}
          />
          <pointLight position={[-4, -2, -2]} intensity={0.75} color="#ff7900" />

          <CameraRig sceneId={sceneId} reducedMotion={reducedMotion} />
          <CentralGlow sceneId={sceneId} reducedMotion={reducedMotion} />
          <ParticleField sceneId={sceneId} isMobile={isMobile} reducedMotion={reducedMotion} />
          <MemoryFragments3D visible={sceneId === 'goodbye2026'} reducedMotion={reducedMotion} />
          <Portal3D active={sceneId === 'transition'} reducedMotion={reducedMotion} />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
