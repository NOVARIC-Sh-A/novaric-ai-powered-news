import React, { useId, useState } from 'react';
import { MUTED, NAVY } from './maragonPresenterUi';
import { portraitInitials } from './MediaPortrait';

/**
 * Profile-header portrait. The shape follows the approved reference:
 * a circle behind the subject, the head and shoulders above the circle,
 * the lower body clipped to the circle. Colours are the existing page
 * tokens: the panel is the page background, the circle is navy.
 * No new palette, no white plate, no ring.
 *
 * A missing cut-out, or one that fails to load, clips the original portrait
 * inside the circle. No portrait at all shows initials on that circle.
 */
const CUTOUT_CSS = `
.media-portrait-cutout-wrap { display: flex; flex-direction: column; align-items: center; flex-shrink: 0; }
/* Circle diameter is the measured .who row (h1 49px + 4px + sub 19px = 72px). The panel is only tall enough for the head to rise above that circle. */
.media-portrait-cutout { position: relative; width: 96px; height: 120px; background: transparent; border: 0; box-shadow: none; }
.media-portrait-cutout__circle { position: absolute; left: 50%; bottom: 0; width: 72px; height: 72px; transform: translateX(-50%); border-radius: 50%; background: ${NAVY}; overflow: hidden; }
.media-portrait-cutout__subject { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: var(--portrait-position, 50% 18%); display: block; border: 0; background: transparent; }
.media-portrait-cutout__subject--cutout { object-position: 50% 0%; }
.media-portrait-cutout__initials { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; color: #ffffff; font-weight: 800; font-size: 22px; letter-spacing: -0.01em; }
.media-portrait-cutout__pending { margin: 4px 0 0; max-width: 9.5rem; text-align: center; font-size: 12px; line-height: 1.3; color: ${MUTED}; }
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
        <div className="media-portrait-cutout__circle">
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
          {!showCutout && !showPlain ? (
            <div className="media-portrait-cutout__initials" role="img" aria-label={`${alt}. ${pendingLabel}`}>
              {portraitInitials(alt)}
            </div>
          ) : null}
        </div>
        {showCutout ? (
          <>
            <svg width="0" height="0" aria-hidden="true" focusable="false">
              <defs>
                <mask id={clipId} maskUnits="objectBoundingBox" maskContentUnits="objectBoundingBox">
                  {/* 96×120 panel. 72px circle sits on the bottom: centre (0.5, 0.7), radii 36/96 and 36/120. */}
                  <rect width="1" height="1" fill="black" />
                  <rect x="0" y="0" width="1" height="0.62" fill="white" />
                  <ellipse cx="0.5" cy="0.7" rx="0.375" ry="0.3" fill="white" />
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
