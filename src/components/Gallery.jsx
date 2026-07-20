import { useState, useEffect, useCallback } from 'react';

export default function Gallery({ images = [], projectTitle }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  const openPreview = (index) => {
    setSelectedImage(index);
    setIsOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closePreview = () => {
    setIsOpen(false);
    document.body.style.overflow = '';
  };

  const handleKeyDown = useCallback((e) => {
    if (!isOpen) return;
    if (e.key === 'Escape') {
      closePreview();
    } else if (e.key === 'ArrowRight' && images.length > 0) {
      setSelectedImage(prev => (prev + 1) % images.length);
    } else if (e.key === 'ArrowLeft' && images.length > 0) {
      setSelectedImage(prev => (prev - 1 + images.length) % images.length);
    }
  }, [isOpen, images.length]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  if (images.length === 0) {
    return (
      <div className="gallery-empty">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="gallery-empty-icon">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="m21 15-5-5L5 21" />
        </svg>
        <p>Screenshots coming soon</p>

        <style>{`
          .gallery-empty {
            text-align: center;
            padding: var(--space-4xl);
            background: var(--bg-card);
            border: 1px dashed var(--border-light);
            border-radius: var(--radius-2xl);
            color: var(--text-muted);
          }
          .gallery-empty-icon {
            opacity: 0.4;
            margin-bottom: var(--space-md);
          }
          .gallery-empty p {
            font-size: var(--text-sm);
            font-weight: 500;
            margin: 0;
          }
        `}</style>
      </div>
    );
  }

  return (
    <>
      <div className="gallery-grid">
        {images.map((image, index) => (
          <button
            key={index}
            className="gallery-item"
            onClick={() => openPreview(index)}
            aria-label={`View ${projectTitle} image ${index + 1}`}
          >
            <img
              src={image}
              alt={`${projectTitle} - Image ${index + 1}`}
              loading="lazy"
              className="gallery-image"
            />
            <div className="gallery-item-overlay">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
              </svg>
            </div>
          </button>
        ))}
      </div>

      {/* Fullscreen Preview */}
      {isOpen && (
        <div className="gallery-preview" onClick={closePreview} role="dialog" aria-label="Image preview">
          <div className="gallery-preview-content" onClick={e => e.stopPropagation()}>
            <button className="gallery-preview-close" onClick={closePreview} aria-label="Close preview">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            
            {images.length > 1 && (
              <>
                <button
                  className="gallery-preview-nav gallery-prev"
                  onClick={() => setSelectedImage(prev => (prev - 1 + images.length) % images.length)}
                  aria-label="Previous image"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>
                <button
                  className="gallery-preview-nav gallery-next"
                  onClick={() => setSelectedImage(prev => (prev + 1) % images.length)}
                  aria-label="Next image"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </>
            )}

            <div className="gallery-preview-image-wrapper">
              <img
                src={images[selectedImage]}
                alt={`${projectTitle} - Image ${selectedImage + 1}`}
                className="gallery-preview-image"
              />
            </div>

            <div className="gallery-preview-counter">
              {selectedImage + 1} / {images.length}
            </div>
          </div>
        </div>
      )}

      <style>{`
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: var(--space-md);
        }
        .gallery-item {
          position: relative;
          aspect-ratio: 16/10;
          border-radius: var(--radius-lg);
          overflow: hidden;
          cursor: pointer;
          border: 1px solid var(--border-light);
          background: var(--bg-tertiary);
          padding: 0;
          transition: all 0.3s ease;
        }
        .gallery-item:hover {
          border-color: var(--primary);
          transform: scale(1.02);
          box-shadow: var(--shadow-glow);
        }
        .gallery-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .gallery-item:hover .gallery-image {
          transform: scale(1.05);
        }
        .gallery-item-overlay {
          position: absolute;
          inset: 0;
          background: rgba(5, 8, 22, 0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
          color: white;
        }
        .gallery-item:hover .gallery-item-overlay {
          opacity: 1;
        }
        .gallery-preview {
          position: fixed;
          inset: 0;
          z-index: 1200;
          background: rgba(5, 8, 22, 0.95);
          backdrop-filter: blur(20px);
          display: flex;
          align-items: center;
          justify-content: center;
          animation: fadeIn 0.3s ease;
        }
        .gallery-preview-content {
          position: relative;
          width: 90vw;
          max-width: 1200px;
          max-height: 90vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .gallery-preview-close {
          position: absolute;
          top: -3rem;
          right: 0;
          z-index: 10;
          background: transparent;
          border: none;
          color: white;
          cursor: pointer;
          padding: 0.5rem;
          transition: opacity 0.3s ease;
        }
        .gallery-preview-close:hover {
          opacity: 0.7;
        }
        .gallery-preview-nav {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 10;
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.2);
          color: white;
          width: 48px;
          height: 48px;
          border-radius: var(--radius-full);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }
        .gallery-preview-nav:hover {
          background: rgba(255,255,255,0.2);
        }
        .gallery-prev {
          left: -4rem;
        }
        .gallery-next {
          right: -4rem;
        }
        .gallery-preview-image-wrapper {
          max-height: 80vh;
          overflow: hidden;
          border-radius: var(--radius-xl);
        }
        .gallery-preview-image {
          max-width: 100%;
          max-height: 80vh;
          object-fit: contain;
        }
        .gallery-preview-counter {
          position: absolute;
          bottom: -2.5rem;
          left: 50%;
          transform: translateX(-50%);
          color: var(--text-muted);
          font-size: var(--text-sm);
          font-weight: 500;
        }

        @media (max-width: 768px) {
          .gallery-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .gallery-prev {
            left: 0.5rem;
          }
          .gallery-next {
            right: 0.5rem;
          }
        }
        @media (max-width: 480px) {
          .gallery-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}
