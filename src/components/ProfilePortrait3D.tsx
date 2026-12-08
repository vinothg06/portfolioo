import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { Camera, RotateCcw, Sparkles, MapPin } from 'lucide-react';
import { PROFILE } from '../data/resumeData';
import { TiltCard3D } from './TiltCard3D';

const STORAGE_KEY = 'vinoth_portfolio_avatar_preview';

export function ProfilePortrait3D() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imgSrc, setImgSrc] = useState<string>(PROFILE.profileImage);
  const [hasCustomPreview, setHasCustomPreview] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setImgSrc(saved);
        setHasCustomPreview(true);
      }
    } catch {
      // Ignore storage access issues
    }
  }, []);

  const handleImageError = () => {
    if (imgSrc !== PROFILE.placeholderImage) {
      setImgSrc(PROFILE.placeholderImage);
      setHasCustomPreview(false);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) return;
      setImgSrc(result);
      setHasCustomPreview(true);
      try {
        localStorage.setItem(STORAGE_KEY, result);
      } catch {
        // Ignore storage quota errors
      }
    };
    reader.readAsDataURL(file);
  };

  const handleReset = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    setHasCustomPreview(false);
    setImgSrc(PROFILE.profileImage);
  };

  const isPlaceholder = imgSrc === PROFILE.placeholderImage;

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
              className={`portrait-img ${isPlaceholder ? 'is-placeholder' : ''}`}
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

            <div className="portrait-actions">
              <button
                type="button"
                className="portrait-upload-btn"
                onClick={handleUploadClick}
                title="Preview your own photo here (or save your photo as public/profile.jpg)"
              >
                <Camera size={14} />
                <span>{isPlaceholder ? 'Add Photo' : 'Change'}</span>
              </button>
              {hasCustomPreview && (
                <button
                  type="button"
                  className="portrait-reset-btn"
                  onClick={handleReset}
                  title="Revert to default placeholder"
                  aria-label="Reset portrait photo"
                >
                  <RotateCcw size={13} />
                </button>
              )}
            </div>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="sr-only"
            aria-label="Upload portrait photo"
          />
        </div>
      </TiltCard3D>
    </div>
  );
}
