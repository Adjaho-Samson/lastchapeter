import { useRef, useState } from 'react';
import { PERSPECTIVES_2027, SCENE_TEXTS } from '../data/story';

export default function Hello2027() {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const dragRef = useRef({ active: false, x: 0, y: 0 });

  const handlePointerDown = (e) => {
    dragRef.current = { active: true, x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    setRotation({
      x: Math.max(-20, Math.min(20, -dy * 0.14)),
      y: Math.max(-28, Math.min(28, dx * 0.18)),
    });
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <section
      className="scene-content"
      aria-label="Scène 6 — Hello 2027"
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      <p className="eyebrow">Hello 2027</p>

      <div
        className="display-year"
        onPointerDown={handlePointerDown}
        style={{
          cursor: 'grab',
          userSelect: 'none',
          transform: `perspective(900px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          transition: dragRef.current.active ? 'none' : 'transform 0.45s ease',
        }}
        title="Glissez pour faire pivoter 2027"
      >
        2027
      </div>

      <p className="drag-hint">Glissez sur 2027 pour l'incliner</p>

      <p className="narrative-lead" style={{ marginTop: '1rem' }}>
        {SCENE_TEXTS.hello2027.lines.join(' ')}
      </p>

      <p className="eyebrow" style={{ marginTop: '1.35rem', marginBottom: '0.4rem' }}>
        Perspectives pour 2027
      </p>

      <div className="perspectives-grid">
        {PERSPECTIVES_2027.map((item) => (
          <span key={item} className="perspective-chip">
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
