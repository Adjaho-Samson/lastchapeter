import { useEffect, useState } from 'react';
import { GOODBYE_2026_CHAPTERS } from '../data/story';

export default function Goodbye2026() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    if (manual) return undefined;
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % GOODBYE_2026_CHAPTERS.length);
    }, 8500);
    return () => clearInterval(interval);
  }, [manual]);

  const chapter = GOODBYE_2026_CHAPTERS[activeIdx];

  return (
    <section className="scene-content" aria-label="Scène 3 — Goodbye 2026">
      <p className="eyebrow">Goodbye 2026</p>

      <div className="chapter-tabs" role="tablist" aria-label="Tableaux de 2026">
        {GOODBYE_2026_CHAPTERS.map((ch, idx) => (
          <button
            key={ch.id}
            type="button"
            role="tab"
            aria-selected={idx === activeIdx}
            className={`chapter-pill${idx === activeIdx ? ' active' : ''}`}
            onClick={() => {
              setManual(true);
              setActiveIdx(idx);
            }}
          >
            {ch.title}
          </button>
        ))}
      </div>

      <article className="memory-panel" key={chapter.id}>
        <p className="memory-panel__tag" style={{ color: chapter.accent }}>
          {chapter.tag}
        </p>
        <h2 className="memory-panel__title">{chapter.title}</h2>

        <ul className="memory-list">
          {chapter.items.map((item) => (
            <li
              key={item.label}
              className={`memory-item${item.isQuote ? ' quote-item' : ''}`}
            >
              <p className="memory-item__label">{item.label}</p>
              <p className="memory-item__detail">
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="memory-item__link"
                  >
                    {item.detail}
                  </a>
                ) : (
                  item.detail
                )}
              </p>
            </li>
          ))}
        </ul>
      </article>
    </section>
  );
}
