import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Champ de particules 3D adaptatif.
 * - Réduit automatiquement le nombre de particules sur mobile.
 * - Change de dynamique selon la scène (2026, désintégration, portail, 2027).
 */
export default function ParticleField({ sceneId, isMobile, reducedMotion }) {
  const pointsRef = useRef();
  const count = isMobile ? 320 : 900;

  const { positions, basePositions, velocities } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const base = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);

    for (let i = 0; i < count; i += 1) {
      const i3 = i * 3;
      const radius = 2.2 + Math.random() * 11;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta) * 0.65;
      const z = radius * Math.cos(phi) - 2.5;

      pos[i3] = x;
      pos[i3 + 1] = y;
      pos[i3 + 2] = z;

      base[i3] = x;
      base[i3 + 1] = y;
      base[i3 + 2] = z;

      vel[i3] = (Math.random() - 0.5) * 0.015;
      vel[i3 + 1] = (Math.random() - 0.5) * 0.015;
      vel[i3 + 2] = (Math.random() - 0.5) * 0.015;
    }

    return { positions: pos, basePositions: base, velocities: vel };
  }, [count]);

  const targetColor = useMemo(() => {
    if (sceneId === 'hello2027' || sceneId === 'nextChapter' || sceneId === 'finale') {
      return new THREE.Color('#ff9e42');
    }
    if (sceneId === 'transition') {
      return new THREE.Color('#ff7900');
    }
    if (sceneId === 'lastChapter') {
      return new THREE.Color('#f1eee9');
    }
    return new THREE.Color('#ff7900');
  }, [sceneId]);

  useFrame((state, delta) => {
    const pts = pointsRef.current;
    if (!pts) return;

    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const speed = reducedMotion ? 0.15 : 1;

    pts.rotation.y += dt * 0.03 * speed;
    pts.rotation.x = Math.sin(t * 0.12 * speed) * 0.08;

    const attr = pts.geometry.attributes.position;
    const arr = attr.array;

    const isDissolving = sceneId === 'lastChapter';
    const isPortal = sceneId === 'transition';
    const is2027 = sceneId === 'hello2027' || sceneId === 'nextChapter' || sceneId === 'finale';

    for (let i = 0; i < count; i += 1) {
      const i3 = i * 3;
      if (isPortal) {
        // Aspiration vers le centre du portail
        arr[i3] += (-arr[i3] * 0.55 + Math.sin(t + i) * 0.12) * dt * speed;
        arr[i3 + 1] += (-arr[i3 + 1] * 0.55 + Math.cos(t + i) * 0.12) * dt * speed;
        arr[i3 + 2] += dt * 2.2 * speed;
        if (arr[i3 + 2] > 5) arr[i3 + 2] = -9;
      } else if (isDissolving) {
        // Dispersion progressive des fragments
        arr[i3] += velocities[i3] * 5.2 * speed;
        arr[i3 + 1] += velocities[i3 + 1] * 5.2 * speed;
        arr[i3 + 2] += velocities[i3 + 2] * 3.8 * speed;
      } else if (is2027) {
        // Flottement ascendant lumineux
        arr[i3] += (basePositions[i3] - arr[i3]) * dt * 0.4;
        arr[i3 + 1] += Math.sin(t * 0.8 + i * 0.1) * dt * 0.18 * speed;
        arr[i3 + 2] += (basePositions[i3 + 2] - arr[i3 + 2]) * dt * 0.4;
      } else {
        // Dérive cinématographique douce
        arr[i3] += (basePositions[i3] - arr[i3]) * dt * 0.35;
        arr[i3 + 1] += (basePositions[i3 + 1] - arr[i3 + 1]) * dt * 0.35;
        arr[i3 + 2] += (basePositions[i3 + 2] - arr[i3 + 2]) * dt * 0.35;
      }
    }

    attr.needsUpdate = true;
    pts.material.color.lerp(targetColor, dt * 1.4);
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={isMobile ? 0.065 : 0.055}
        color="#d4a45a"
        transparent
        opacity={0.78}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
