import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

const FRAGMENTS = [
  { position: [-3.1, 0.9, -2.4], color: '#ff9e42', size: [0.55, 0.85, 0.08], speed: 0.5 },
  { position: [3.0, 0.65, -2.9], color: '#ff7900', size: [0.65, 0.65, 0.08], speed: 0.42 },
  { position: [-2.4, -1.05, -3.2], color: '#f1eee9', size: [0.7, 0.5, 0.08], speed: 0.38 },
  { position: [2.5, -0.95, -3.5], color: '#b85300', size: [0.5, 0.75, 0.08], speed: 0.46 },
];

/**
 * Fragments 3D symboliques en orbite autour des 4 tableaux de GOODBYE 2026.
 */
export default function MemoryFragments3D({ visible, reducedMotion }) {
  const groupRef = useRef();
  const itemRefs = useRef([]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const speed = reducedMotion ? 0.15 : 1;

    const targetScale = visible ? 1 : 0.01;
    groupRef.current.scale.lerp(
      { x: targetScale, y: targetScale, z: targetScale },
      dt * 2.5
    );
    groupRef.current.visible = groupRef.current.scale.x > 0.04;

    itemRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const cfg = FRAGMENTS[idx];
      mesh.rotation.y += dt * cfg.speed * 0.6 * speed;
      mesh.rotation.x = Math.sin(t * cfg.speed * speed + idx) * 0.22;
      mesh.position.y = cfg.position[1] + Math.sin(t * 0.7 * speed + idx * 1.4) * 0.18;
    });
  });

  return (
    <group ref={groupRef} scale={[0.01, 0.01, 0.01]}>
      {FRAGMENTS.map((frag, idx) => (
        <mesh
          key={frag.color}
          ref={(el) => {
            itemRefs.current[idx] = el;
          }}
          position={frag.position}
        >
          <boxGeometry args={frag.size} />
          <meshStandardMaterial
            color={frag.color}
            emissive={frag.color}
            emissiveIntensity={0.45}
            transparent
            opacity={0.42}
            roughness={0.35}
            metalness={0.65}
          />
        </mesh>
      ))}
    </group>
  );
}
