import React, { useId, useState } from 'react';
import { MUTED, NAVY, RED } from './maragonPresenterUi';
import { portraitInitials } from './MediaPortrait';

/**
 * Profile-header portrait.
 * Back to front: a navy circle, a passport-proportion red plate (35×45 mm, 7:9)
 * at 70% opacity in the site red, then the cut-out. The head fills most of the
 * plate and may rise a little above its top edge.
 * No cut-out: the original portrait is clipped to the plate. No portrait: initials.
 */
const CUTOUT_CSS = `
.media-portrait-cutout-wrap { display: flex; flex-direction: column; align-items: center; flex-shrink: 0; }
.media-portrait-cutout { position: relative; width: 120px; height: 140px; background: transparent; border: 0; box-shadow: none; }
.media-portrait-cutout__circle { position: absolute; left: 50%; bottom: 0; width: 120px; height: 120px; transform: translateX(-50%); border-radius: 50%; background: ${NAVY}; }
.media-portrait-cutout__passport { position: absolute; left: 50%; bottom: 6px; width: 90px; aspect-ratio: 7 / 9; transform: translateX(-50%); background: color-mix(in srgb, ${RED} 70%, transparent); overflow: hidden; }
.media-portrait-cutout__subject { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: var(--portrait-position, 50% 18%); display: block; border: 0; background: transparent; }
.media-portrait-cutout__subject--cutout { object-position: 50% 12%; }
.media-portrait-cutout__initials { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; color: #ffffff; font-weight: 800; font-size: 28px; letter-spacing: -0.01em; }
.media-portrait-cutout__pending { margin: 4px 0 0; max-width: 9.5rem; text-align: center; font-size: 12px; line-height: 1.3; color: ${MUTED}; }
@media (min-width: 768px) {
  .media-portrait-cutout { width: 168px; height: 196px; }
  .media-portrait-cutout__circle { width: 168px; height: 168px; }
  .media-portrait-cutout__passport { width: 126px; bottom: 8px; }
  .media-portrait-cutout__initials { font-size: 36px; }
}
`;

type Mode = 'cutout' | 'contained' | 'initials';

export const MediaPortraitCutout: React.FC<{
  src?: string | null;
  cutoutSrc?: string | null;
  alt: string;
  objectPosition?: string;
  pendingLabel?: string;
  onMissing?: () => void;
}> = ({ src, cutoutSrc, alt, objectPosition = '50% 12%', pendingLabel = 'Foto në pritje', onMissing }) => {
  const clipId = useId().replace(/:/g, '');
  const [mode, setMode] = useState<Mode>(!src ? 'initials' : cutoutSrc ? 'cutout' : 'contained');
  const showCutout = mode === 'cutout' && Boolean(cutoutSrc);
  const showPlain = mode === 'contained' && Boolean(src);
  return (
    <div className="media-portrait-cutout-wrap">
      <style>{CUTOUT_CSS}</style>
      <div
        className="media-portrait-cutout"
        data-media-portrait-cutout={showCutout ? 'cutout' : showPlain ? 'contained' : 'initials'}
        style={{ ['--portrait-position' as string]: objectPosition }}
      >
        <div className="media-portrait-cutout__circle" aria-hidden={showCutout || showPlain ? true : undefined}>
          {!showCutout && !showPlain ? (
            <div className="media-portrait-cutout__initials" role="img" aria-label={`${alt}. ${pendingLabel}`}>
              {portraitInitials(alt)}
            </div>
          ) : null}
        </div>
        <div className="media-portrait-cutout__passport" data-passport-frame="7x9">
          {showPlain ? (
            <img
              className="media-portrait-cutout__subject"
              src={src || undefined}
              alt={alt}
              onError={() => {
                setMode('initials');
                onMissing?.();
              }}
            />
          ) : null}
        </div>
        {showCutout ? (
          <>
            <svg width="0" height="0" aria-hidden="true" focusable="false">
              <defs>
                <mask id={clipId} maskUnits="objectBoundingBox" maskContentUnits="objectBoundingBox">
                  {/* Passport plate is 75% of the stage width, 7:9, sitting just above the bottom.
                      The mask is that plate plus a short band above it so the head can rise past the top edge. */}
                  <rect width="1" height="1" fill="black" />
                  <rect x="0.125" y="0.08" width="0.75" height="0.88" fill="white" />
                </mask>
              </defs>
            </svg>
            <img
              className="media-portrait-cutout__subject media-portrait-cutout__subject--cutout"
              src={cutoutSrc || undefined}
              alt={alt}
              style={{ mask: `url(#${clipId})`, WebkitMask: `url(#${clipId})` }}
              onError={() => setMode('contained')}
            />
          </>
        ) : null}
      </div>
      {!showCutout && !showPlain ? <p className="media-portrait-cutout__pending">{pendingLabel}</p> : null}
    </div>
  );
};
