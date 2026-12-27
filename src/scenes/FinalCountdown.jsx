import { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { soundEngine } from '../audio/soundEngine';

const STEPS = ['03', '02', '01', '2026'];

export default function FinalCountdown() {
  const [step, setStep] = useState(0);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    soundEngine.playImpact(72, 0.35);
    const timers = [
      setTimeout(() => {
        setStep(1);
        soundEngine.playImpact(82, 0.38);
      }, 2200),
      setTimeout(() => {
        setStep(2);
        soundEngine.playImpact(94, 0.42);
      }, 4400),
      setTimeout(() => {
        setStep(3);
        soundEngine.playImpact(58, 0.85);
      }, 6800),
    ];
    return () => timers.forEach(clearTimeout);
  }, [cycle]);

  const handleReplayCountdown = () => {
    setStep(0);
    setCycle((c) => c + 1);
  };

  const isYear = step === 3;

  return (
    <section
      className={`scene-content${step > 0 && step < 3 ? ' shake-subtle' : ''}`}
      aria-label="Scène 2 — The Final Countdown"
    >
      <p className="eyebrow">The Final Countdown</p>

      {isYear ? (
        <>
          <div className="display-year" key={`year-${cycle}`}>
            2026
          </div>
          <p className="narrative-sub" style={{ marginTop: '1.1rem' }}>
            Une année d'essais, de défis, de progression et de rencontres.
          </p>
          <div className="actions-row">
            <button
              type="button"
              className="action-btn"
              onClick={handleReplayCountdown}
            >
              <RotateCcw size={14} />
              <span>Rejouer le compte à rebours</span>
            </button>
          </div>
        </>
      ) : (
        <div className="countdown-digit" key={`${cycle}-${step}`}>
          {STEPS[step]}
        </div>
      )}
    </section>
  );
}
