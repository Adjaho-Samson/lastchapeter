import { useEffect, useState } from 'react';
import { SCENE_TEXTS } from '../data/story';
import { soundEngine } from '../audio/soundEngine';

export default function LastChapter() {
  const [cracked, setCracked] = useState(false);
  const [dissolving, setDissolving] = useState(false);

  useEffect(() => {
    const tCrack = setTimeout(() => {
      setCracked(true);
      soundEngine.playImpact(58, 0.7);
    }, 1800);
    const tDissolve = setTimeout(() => {
      setDissolving(true);
      soundEngine.playImpact(44, 1.1);
    }, 4200);
    return () => {
      clearTimeout(tCrack);
      clearTimeout(tDissolve);
    };
  }, []);

  return (
    <section className="scene-content" aria-label="Scène 4 — The Last Chapter">
      <p className="eyebrow">The Last Chapter</p>

      <div className="year-crack-stage">
        <div className={`display-year year-cracked${dissolving ? ' dissolving' : ''}`}>
          2026
        </div>
        <svg
          className={`crack-overlay${cracked ? ' visible' : ''}${dissolving ? ' fade' : ''}`}
          viewBox="0 0 600 220"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M190 10 L218 68 L202 108 L236 164 L214 212"
            stroke="#ff9e42"
            strokeWidth="2.2"
          />
          <path
            d="M218 68 L272 92 L310 74"
            stroke="#f1eee9"
            strokeWidth="1.4"
          />
          <path
            d="M358 18 L342 78 L368 124 L348 188"
            stroke="#ff7900"
            strokeWidth="2"
          />
          <path
            d="M342 78 L294 128 L276 172"
            stroke="#ff9e42"
            strokeWidth="1.3"
          />
        </svg>
      </div>

      <p className="narrative-lead" style={{ marginTop: '1.6rem' }}>
        {SCENE_TEXTS.lastChapter.quote}
      </p>
      <p
        className="eyebrow"
        style={{ marginTop: '1rem', fontSize: '0.88rem', opacity: dissolving ? 1 : 0.65 }}
      >
        {SCENE_TEXTS.lastChapter.closing}
      </p>
    </section>
  );
}
