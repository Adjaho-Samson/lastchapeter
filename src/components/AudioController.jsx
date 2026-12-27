import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { soundEngine } from '../audio/soundEngine';

/**
 * Contrôleur audio ambiant (désactivé par défaut).
 */
export default function AudioController({ universe }) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    soundEngine.setUniverse(universe);
    if (universe === 'transition') {
      soundEngine.playTransitionSwell();
    } else if (universe === '2027') {
      soundEngine.playResolution();
    }
  }, [universe]);

  useEffect(() => {
    return () => {
      soundEngine.dispose();
    };
  }, []);

  const toggleAudio = async () => {
    if (!enabled) {
      const ok = await soundEngine.enable(universe);
      if (ok) setEnabled(true);
    } else {
      soundEngine.disable();
      setEnabled(false);
    }
  };

  return (
    <button
      type="button"
      className="audio-control"
      onClick={toggleAudio}
      aria-label={enabled ? 'Couper le son' : 'Activer le son ambiant'}
      aria-pressed={enabled}
    >
      {enabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
      <span>{enabled ? 'Son actif' : 'Activer le son'}</span>
    </button>
  );
}
