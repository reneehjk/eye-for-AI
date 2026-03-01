import { useMemo } from 'react';
import styles from './OptionCard.module.css';

function getAssetUrl(filename) {
  try {
    return new URL(`../assets/${filename}`, import.meta.url).href;
  } catch {
    return '';
  }
}

export default function OptionCard({ option, selected, onSelect, aspect = 'portrait', videoRef, onVideoEnd }) {
  const src = option.src ? getAssetUrl(option.src) : '';
  const isVideo = useMemo(() => /\.(mp4|webm|ogg)$/i.test(option.src || ''), [option.src]);

  const mediaContent = isVideo ? (
    <video
      ref={videoRef}
      src={src}
      muted
      playsInline
      onEnded={onVideoEnd}
      className={styles.media}
    />
  ) : (
    <img src={src} alt="" className={styles.media} />
  );

  return (
    <button
      type="button"
      className={`${styles.card} ${styles[aspect]} ${selected ? styles.cardSelected : ''}`}
      onClick={() => onSelect(option.id)}
      aria-pressed={selected}
      aria-label={`Select ${option.label}`}
    >
      <div className={styles.frame}>
        {src ? mediaContent : <span className={styles.label}>{option.label}</span>}
      </div>
    </button>
  );
}
