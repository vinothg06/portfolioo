import { useState } from 'react';
import { Sparkles, MapPin } from 'lucide-react';
import { PROFILE } from '../data/resumeData';
import { TiltCard3D } from './TiltCard3D';

export function ProfilePortrait3D() {
  const [imgSrc, setImgSrc] = useState<string>(PROFILE.profileImage);

  const handleImageError = () => {
    if (imgSrc !== PROFILE.placeholderImage) {
      setImgSrc(PROFILE.placeholderImage);
    }
  };

  return (
    <div className="portrait-stage">
      {/* Ambient 3D Halo Rings behind portrait */}
      <div className="portrait-halo-ring ring-outer" aria-hidden="true" />
      <div className="portrait-halo-ring ring-inner" aria-hidden="true" />

      <TiltCard3D className="portrait-card-3d" maxTilt={12} glareColor="rgba(56, 189, 248, 0.25)">
        <div className="portrait-frame">
          {/* Corner holographic brackets */}
          <span className="hud-corner tl" aria-hidden="true" />
          <span className="hud-corner tr" aria-hidden="true" />
          <span className="hud-corner bl" aria-hidden="true" />
          <span className="hud-corner br" aria-hidden="true" />

          <div className="portrait-image-wrap">
            <img
              src={imgSrc}
              alt={`${PROFILE.name} portrait`}
              onError={handleImageError}
              className="portrait-img"
            />
            <div className="portrait-scanline" aria-hidden="true" />
            <div className="portrait-vignette" aria-hidden="true" />
          </div>

          {/* Floating 3D HUD Badges */}
          <div className="portrait-badge-top">
            <Sparkles size={14} />
            <span>GenAI &amp; AI/ML</span>
          </div>

          <div className="portrait-footer-hud">
            <div className="portrait-identity">
              <strong>{PROFILE.name}</strong>
              <span>
                <MapPin size={12} /> {PROFILE.location}
              </span>
            </div>
          </div>
        </div>
      </TiltCard3D>
    </div>
  );
}
