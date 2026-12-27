import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

/**
 * Portail tridimensionnel pour la SCÈNE 5 — THE TRANSITION.
 */
export default function Portal3D({ active, reducedMotion }) {
  const groupRef = useRef();
  const outerRing = useRef();
  const innerRing = useRef();

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const dt = Math.min(delta, 0.05);
    const speed = reducedMotion ? 0.2 : 1;

    const targetScale = active ? 1 : 0.01;
    groupRef.current.scale.lerp(
      { x: targetScale, y: targetScale, z: targetScale },
      dt * 2.2
    );
    groupRef.current.visible = groupRef.current.scale.x > 0.03;

    if (outerRing.current) {
      outerRing.current.rotation.z += dt * 0.45 * speed;
    }
    if (innerRing.current) {
      innerRing.current.rotation.z -= dt * 0.72 * speed;
      innerRing.current.rotation.x += dt * 0.2 * speed;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, -2.5]} scale={[0.01, 0.01, 0.01]}>
      <mesh ref={outerRing}>
        <torusGeometry args={[2.1, 0.045, 16, 96]} />
        <meshStandardMaterial
          color="#ff9e42"
          emissive="#ff7900"
          emissiveIntensity={1.8}
          roughness={0.22}
          metalness={0.75}
        />
      </mesh>
      <mesh ref={innerRing}>
        <torusGeometry args={[1.55, 0.03, 16, 80]} />
        <meshStandardMaterial
          color="#f1eee9"
          emissive="#ff9e42"
          emissiveIntensity={1.9}
          roughness={0.2}
          metalness={0.6}
        />
      </mesh>
      <mesh>
        <circleGeometry args={[1.45, 64]} />
        <meshBasicMaterial color="#ff7900" transparent opacity={0.14} />
      </mesh>
    </group>
  );
}
