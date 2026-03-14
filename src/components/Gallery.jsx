import React, { useState } from 'react'
import { Play, X, Volume2, VolumeX } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { translations } from '../translations'
import './Gallery.css'

// Import images
const img1 = 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2071&auto=format&fit=crop';
const img2 = 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop';
const img3 = 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1974&auto=format&fit=crop';
const img4 = 'https://images.unsplash.com/photo-1445116572660-2360f48c2b74?q=80&w=2070&auto=format&fit=crop';

// Import videos
const video1 = 'https://www.w3schools.com/html/mov_bbb.mp4';
const video2 = 'https://www.w3schools.com/html/mov_bbb.mp4';

const Gallery = () => {
  const [selectedVideo, setSelectedVideo] = useState(null)
  const [isMuted, setIsMuted] = useState(false)
  const { t } = useLanguage()
  const images = [
    {
      id: 1,
      src: img1,
      title: 'Sixpoint Ambiance',
      category: 'cafe'
    },
    {
      id: 2,
      src: img2,
      title: 'Perfect Setting',
      category: 'interior'
    },
    {
      id: 3,
      src: img3,
      title: 'Coffee Culture',
      category: 'coffee'
    },
    {
      id: 4,
      src: img4,
      title: 'Cozy Atmosphere',
      category: 'ambiance'
    },
  ]

  const videos = [
    {
      id: 1,
      src: video1,
      title: 'Every corner at Six Point Cafe feels like your favorite spot ✨',
      description: 'المكان اللي هتهرب فيه من الدوشة',
      thumbnail: img3,
      duration: '0:45'
    },
    {
      id: 2,
      src: video2,
      title: 'The perfect drink for winter days 🍫',
      description: 'الهوت شوكليت كيندر - دفا وطعم',
      thumbnail: img1,
      duration: '0:38'
    }
  ]

  const openVideoModal = (video) => {
    setSelectedVideo(video)
  }

  const closeVideoModal = () => {
    setSelectedVideo(null)
  }

  const toggleMute = () => {
    setIsMuted(!isMuted)
  }

  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <h2>{t(translations.gallery.title)}</h2>
        <p className="gallery-subtitle">
          {t(translations.gallery.subtitle)}
        </p>

        {/* Images Grid */}
        <div className="gallery-grid">
          {images.map((image) => (
            <div key={image.id} className="gallery-item">
              <img
                src={image.src}
                alt={image.title}
                className="gallery-image"
              />
              <div className="gallery-overlay">
                <h3>{image.title}</h3>
                <span className="category-tag">{t(translations.gallery.categories[image.category])}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Videos Section with Amazing Design */}
        <div className="videos-section">
          <h3 className="section-title">{t(translations.gallery.videosTitle)}</h3>
          <p className="videos-subtitle">{t(translations.gallery.videosSubtitle)}</p>

          <div className="videos-showcase">
            {videos.map((video) => (
              <div key={video.id} className="video-card">
                <div className="video-thumbnail-wrapper" onClick={() => openVideoModal(video)}>
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="video-thumbnail"
                  />
                  <div className="video-overlay">
                    <div className="play-button-wrapper">
                      <div className="play-button-pulse"></div>
                      <button className="play-button">
                        <Play size={40} fill="white" />
                      </button>
                    </div>
                  </div>
                  <div className="video-duration-badge">{video.duration}</div>
                </div>
                <div className="video-card-content">
                  <h4 className="video-title">{video.title}</h4>
                  <p className="video-description">{video.description}</p>
                  <button
                    className="watch-now-btn"
                    onClick={() => openVideoModal(video)}
                  >
                    <Play size={18} />
                    {t(translations.gallery.watchNow)}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Video Modal */}
        {selectedVideo && (
          <div className="video-modal-overlay" onClick={closeVideoModal}>
            <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close-btn" onClick={closeVideoModal}>
                <X size={28} />
              </button>
              <div className="modal-video-wrapper">
                <video
                  className="modal-video-player"
                  controls
                  autoPlay
                  muted={isMuted}
                >
                  <source src={selectedVideo.src} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                <button className="mute-toggle-btn" onClick={toggleMute}>
                  {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
                </button>
              </div>
              <div className="modal-video-info">
                <h3>{selectedVideo.title}</h3>
                <p>{selectedVideo.description}</p>
              </div>
            </div>
          </div>
        )}

        <div className="social-prompt">
          <p>{t(translations.gallery.socialPrompt)}</p>
          <div className="social-links">
            <a
              href="https://www.instagram.com/sixpoint.eg/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn instagram"
            >
              📷 Instagram
            </a>
            <a
              href="https://www.facebook.com/sixpoint.eg/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn facebook"
            >
              📘 Facebook
            </a>
            <a
              href="https://www.tiktok.com/@six_point_eg"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn tiktok"
            >
              🎵 TikTok
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Gallery
