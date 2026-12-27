import { useEffect, useState } from 'react';
import { SCENE_TEXTS } from '../data/story';

export default function Transition() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setPhase(1), 5200);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="scene-content" aria-label="Scène 5 — The Transition">
      <p className="eyebrow">The Transition</p>
      <p className="narrative-lead" key={phase} style={{ marginTop: '0.8rem' }}>
        {SCENE_TEXTS.transition.lines[phase]}
      </p>
      <p className="narrative-sub" style={{ marginTop: '1.1rem' }}>
        Traversée vers un nouveau chapitre.
      </p>
    </section>
  );
}
