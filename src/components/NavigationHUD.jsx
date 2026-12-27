import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import { SCENES } from '../animations/timeline';

export default function NavigationHUD({
  currentIndex,
  isPaused,
  onSelectScene,
  onPrev,
  onNext,
  onTogglePause,
  onReplay,
}) {
  const current = SCENES[currentIndex];
  const hasAutoDuration = current.duration > 0;

  return (
    <nav className="navigation-hud" aria-label="Navigation entre les scènes">
      <button
        type="button"
        className="hud-btn"
        onClick={onPrev}
        disabled={currentIndex === 0}
        aria-label="Scène précédente"
      >
        <ChevronLeft size={16} />
      </button>

      <div className="hud-dots" role="tablist" aria-label="Progression narrative">
        {SCENES.map((scene) => {
          const isActive = scene.index === currentIndex;
          const isVisited = scene.index < currentIndex;
          return (
            <button
              key={scene.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Aller à la scène ${scene.shortLabel} : ${scene.title}`}
              className={`hud-dot${isActive ? ' active' : ''}${isVisited ? ' visited' : ''}`}
              onClick={() => onSelectScene(scene.index)}
            />
          );
        })}
      </div>

      <button
        type="button"
        className="hud-btn"
        onClick={onNext}
        disabled={currentIndex === SCENES.length - 1}
        aria-label="Scène suivante"
      >
        <ChevronRight size={16} />
      </button>

      <span className="hud-divider" aria-hidden="true" />

      <span className="hud-scene-label">
        {current.shortLabel} · {current.title}
      </span>

      {hasAutoDuration && (
        <button
          type="button"
          className="hud-btn"
          onClick={onTogglePause}
          aria-label={isPaused ? 'Reprendre la lecture' : 'Mettre en pause'}
        >
          {isPaused ? <Play size={14} /> : <Pause size={14} />}
        </button>
      )}

      <button
        type="button"
        className="hud-btn"
        onClick={onReplay}
        aria-label="Revoir l'expérience depuis le début"
      >
        <RotateCcw size={14} />
      </button>
    </nav>
  );
}
