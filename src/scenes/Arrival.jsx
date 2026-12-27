import { useEffect, useState } from 'react';
import { PROJECT_META, SCENE_TEXTS } from '../data/story';

export default function Arrival() {
  const [lineIndex, setLineIndex] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setLineIndex(1), 3600);
    const t2 = setTimeout(() => setLineIndex(2), 6800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <section className="scene-content" aria-label="Scène 1 — The Arrival">
      <p className="eyebrow">{PROJECT_META.challenge}</p>
      <h1 className="display-title" style={{ marginBottom: '1.5rem' }}>
        {PROJECT_META.title}
      </h1>
      <p className="narrative-lead" key={lineIndex}>
        {SCENE_TEXTS.arrival.lines[lineIndex]}
      </p>
      <p className="narrative-sub" style={{ marginTop: '1.25rem' }}>
        {PROJECT_META.slogan}
      </p>
    </section>
  );
}
