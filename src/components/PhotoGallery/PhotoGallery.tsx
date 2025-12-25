import { useState } from 'react'
import './PhotoGallery.css'

interface Photo {
  id: string
  url?: string
  alt: string
}

interface PhotoGalleryProps {
  photos: Photo[]
}

const PhotoGallery = ({ photos }: PhotoGalleryProps) => {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null)

  const handlePhotoClick = (photoId: string) => {
    setSelectedPhoto(photoId)
  }

  const handleCloseModal = () => {
    setSelectedPhoto(null)
  }

  const selectedPhotoData = photos.find((p) => p.id === selectedPhoto)

  return (
    <>
      <div className="photo-gallery">
        {photos.map((photo) => (
          <div
            key={photo.id}
            className="photo-item"
            onClick={() => handlePhotoClick(photo.id)}
          >
            {photo.url ? (
              <img src={photo.url} alt={photo.alt} className="photo-image" />
            ) : (
              <div className="photo-placeholder">
                <span className="photo-placeholder-icon">❤️ </span>
                <span className="photo-placeholder-text">{photo.alt}</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {selectedPhoto && selectedPhotoData && (
        <div className="photo-modal" onClick={handleCloseModal}>
          <div className="photo-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="photo-modal-close" onClick={handleCloseModal}>
              ×
            </button>
            {selectedPhotoData.url ? (
              <img
                src={selectedPhotoData.url}
                alt={selectedPhotoData.alt}
                className="photo-modal-image"
              />
            ) : (
              <div className="photo-modal-placeholder">
                <span className="photo-placeholder-icon">❤️ </span>
                <span className="photo-placeholder-text">{selectedPhotoData.alt}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default PhotoGallery

