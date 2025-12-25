import { useState } from 'react'
import PhotoGallery from '../../components/PhotoGallery/PhotoGallery'
import './Photos.css'

interface Photo {
  id: string
  url?: string
  alt: string
}

const Photos = () => {
  const [photos] = useState<Photo[]>([
    {
      id: '1',
      alt: 'Photo 1',
    },
    {
      id: '2',
      alt: 'Photo 2',
    },
    {
      id: '3',
      alt: 'Photo 3',
    },
    {
      id: '4',
      alt: 'Photo 4',
    },
    {
      id: '5',
      alt: 'Photo 5',
    },
  ])

  return (
    <div className="photos-page">
      <h1 className="photos-title">Мои фотографии:</h1>
      <PhotoGallery photos={photos} />
    </div>
  )
}

export default Photos


