import { useCallback, useEffect, useState } from 'react';
import { SCENES, TOTAL_SCENES } from './animations/timeline';
import SceneManager from './components/SceneManager';
import AudioController from './components/AudioController';
import BrandSignature from './components/BrandSignature';
import NavigationHUD from './components/NavigationHUD';
import Arrival from './scenes/Arrival';
import FinalCountdown from './scenes/FinalCountdown';
import Goodbye2026 from './scenes/Goodbye2026';
import LastChapter from './scenes/LastChapter';
import Transition from './scenes/Transition';
import Hello2027 from './scenes/Hello2027';
import NextChapter from './scenes/NextChapter';
import Finale from './scenes/Finale';

const STORAGE_CHOICE_KEY = 'tchatzdev_lastchapter_choice';
const STORAGE_NOTE_KEY = 'tchatzdev_lastchapter_note';

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [replaySeed, setReplaySeed] = useState(0);

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 768 : false
  );
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const [selectedChoice, setSelectedChoice] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_CHOICE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [userNote, setUserNote] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_NOTE_KEY) || '';
    } catch {
      return '';
    }
  });

  const currentScene = SCENES[currentIndex];

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const onMotionChange = (e) => setReducedMotion(e.matches);

    window.addEventListener('resize', onResize);
    mq?.addEventListener?.('change', onMotionChange);
    return () => {
      window.removeEventListener('resize', onResize);
      mq?.removeEventListener?.('change', onMotionChange);
    };
  }, []);

  useEffect(() => {
    try {
      if (selectedChoice) localStorage.setItem(STORAGE_CHOICE_KEY, selectedChoice);
    } catch {
      // ignore storage errors
    }
  }, [selectedChoice]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_NOTE_KEY, userNote);
    } catch {
      // ignore storage errors
    }
  }, [userNote]);

  const goToScene = useCallback((idx) => {
    const clamped = Math.max(0, Math.min(TOTAL_SCENES - 1, idx));
    setCurrentIndex(clamped);
    setProgress(0);
    setIsPaused(false);
  }, []);

  const handleNext = useCallback(() => {
    goToScene(currentIndex + 1);
  }, [currentIndex, goToScene]);

  const handlePrev = useCallback(() => {
    goToScene(currentIndex - 1);
  }, [currentIndex, goToScene]);

  const handleReplay = useCallback(() => {
    setReplaySeed((s) => s + 1);
    goToScene(0);
  }, [goToScene]);

  // Auto-progression timer for timed scenes
  useEffect(() => {
    const duration = currentScene.duration;
    if (!duration || isPaused) {
      return undefined;
    }

    const tickMs = 200;
    let elapsed = 0;
    setProgress(0);

    const interval = setInterval(() => {
      elapsed += tickMs;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);

      if (elapsed >= duration) {
        clearInterval(interval);
        if (currentIndex < TOTAL_SCENES - 1) {
          setCurrentIndex((prev) => prev + 1);
          setProgress(0);
        }
      }
    }, tickMs);

    return () => clearInterval(interval);
  }, [currentIndex, currentScene.duration, isPaused, replaySeed]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === ' ' && currentScene.duration > 0) {
        e.preventDefault();
        setIsPaused((p) => !p);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, currentScene.duration]);

  const renderScene = () => {
    const key = `${currentScene.id}-${replaySeed}`;
    switch (currentScene.id) {
      case 'arrival':
        return <Arrival key={key} />;
      case 'countdown':
        return <FinalCountdown key={key} />;
      case 'goodbye2026':
        return <Goodbye2026 key={key} />;
      case 'lastChapter':
        return <LastChapter key={key} />;
      case 'transition':
        return <Transition key={key} />;
      case 'hello2027':
        return <Hello2027 key={key} />;
      case 'nextChapter':
        return (
          <NextChapter
            key={key}
            selectedChoice={selectedChoice}
            userNote={userNote}
            onSelectChoice={setSelectedChoice}
            onChangeNote={setUserNote}
            onContinue={handleNext}
          />
        );
      case 'finale':
        return (
          <Finale
            key={key}
            selectedChoice={selectedChoice}
            userNote={userNote}
            onReplay={handleReplay}
          />
        );
      default:
        return <Arrival key={key} />;
    }
  };

  return (
    <main className="app-shell" data-universe={currentScene.universe}>
      <div className="scene-progress-track" aria-hidden="true">
        <div
          className="scene-progress-fill"
          style={{
            width: currentScene.duration > 0 ? `${progress}%` : '100%',
          }}
        />
      </div>

      <SceneManager
        sceneId={currentScene.id}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
      />

      <div className="vignette-overlay" aria-hidden="true" />

      <BrandSignature />
      <AudioController universe={currentScene.universe} />

      <div className="stage-layer interactive">{renderScene()}</div>

      <NavigationHUD
        currentIndex={currentIndex}
        isPaused={isPaused}
        onSelectScene={goToScene}
        onPrev={handlePrev}
        onNext={handleNext}
        onTogglePause={() => setIsPaused((p) => !p)}
        onReplay={handleReplay}
      />
    </main>
  );
}
