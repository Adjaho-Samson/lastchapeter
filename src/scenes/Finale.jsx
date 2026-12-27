import { useState } from 'react';
import { RotateCcw, Share2 } from 'lucide-react';
import { PROJECT_META, SCENE_TEXTS } from '../data/story';

export default function Finale({ selectedChoice, userNote, onReplay }) {
  const [status, setStatus] = useState('');

  const choiceObj = SCENE_TEXTS.nextChapter.choices.find((c) => c.id === selectedChoice);

  const handleShare = async () => {
    const shareData = {
      title: `${PROJECT_META.title} — TchatzDev`,
      text: `${PROJECT_META.slogan} — ${SCENE_TEXTS.finale.headline}`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        setStatus('Merci pour le partage !');
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        setStatus('Lien copié dans le presse-papiers.');
      } else {
        setStatus('Copiez l’adresse du navigateur pour partager.');
      }
    } catch {
      setStatus('');
    }
  };

  return (
    <section className="scene-content" aria-label="Scène 8 — Signed TchatzDev">
      <p className="eyebrow">{SCENE_TEXTS.finale.headline}</p>
      <h2 className="display-title" style={{ marginBottom: '0.7rem' }}>
        {SCENE_TEXTS.finale.greeting}
      </h2>

      {(choiceObj || userNote) && (
        <p className="narrative-sub" style={{ marginBottom: '0.8rem', color: '#f6c96c' }}>
          {choiceObj ? `Votre intention : ${choiceObj.label}` : ''}
          {choiceObj && userNote ? ' · ' : ''}
          {userNote ? `« ${userNote} »` : ''}
        </p>
      )}

      <div className="signature-block">
        <span className="signature-brand">TCHATZDEV</span>
        <p className="narrative-sub">{SCENE_TEXTS.finale.signature}</p>
        <p
          className="eyebrow"
          style={{ marginTop: '0.45rem', marginBottom: 0, fontSize: '0.78rem' }}
        >
          « {SCENE_TEXTS.finale.motto} »
        </p>
      </div>

      <div className="actions-row">
        <button type="button" className="action-btn primary" onClick={onReplay}>
          <RotateCcw size={15} />
          <span>Revoir l'expérience</span>
        </button>
        <button type="button" className="action-btn" onClick={handleShare}>
          <Share2 size={15} />
          <span>Partager l'expérience</span>
        </button>
      </div>

      {status && (
        <p className="toast-msg" role="status">
          {status}
        </p>
      )}
    </section>
  );
}
