import { ArrowRight } from 'lucide-react';
import { SCENE_TEXTS } from '../data/story';

export default function NextChapter({
  selectedChoice,
  userNote,
  onSelectChoice,
  onChangeNote,
  onContinue,
}) {
  const active = SCENE_TEXTS.nextChapter.choices.find((c) => c.id === selectedChoice);

  return (
    <section className="scene-content" aria-label="Scène 7 — Your Next Chapter">
      <p className="eyebrow">Your Next Chapter</p>
      <h2 className="narrative-lead">{SCENE_TEXTS.nextChapter.question}</h2>

      <div className="choices-grid" role="radiogroup" aria-label="Choisir une intention pour 2027">
        {SCENE_TEXTS.nextChapter.choices.map((choice) => {
          const isSelected = selectedChoice === choice.id;
          return (
            <button
              key={choice.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className={`choice-card${isSelected ? ' selected' : ''}`}
              onClick={() => onSelectChoice(choice.id)}
            >
              <span className="choice-card__title">{choice.label}</span>
              <span className="choice-card__sub">{choice.subtitle}</span>
            </button>
          );
        })}
      </div>

      {active && <p className="choice-reflection">« {active.reflection} »</p>}

      <div className="note-input-wrap">
        <label htmlFor="personal-note-2027" className="eyebrow" style={{ display: 'block', marginBottom: '0.45rem' }}>
          Un court message personnel (stocké uniquement sur votre appareil)
        </label>
        <input
          id="personal-note-2027"
          type="text"
          className="note-input"
          maxLength={140}
          placeholder="Écrire une intention pour 2027..."
          value={userNote}
          onChange={(e) => onChangeNote(e.target.value)}
        />
      </div>

      <div className="actions-row">
        <button type="button" className="action-btn primary" onClick={onContinue}>
          <span>Continuer vers le final</span>
          <ArrowRight size={15} />
        </button>
      </div>
    </section>
  );
}
