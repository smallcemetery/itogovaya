import './Stories.css'

interface Story {
  id: string
  avatar: string
  username: string
  borderColor?: 'purple' | 'red' | 'yellow' | 'green' | 'blue'
}

const Stories = () => {
  const stories: Story[] = [
    { id: '1', avatar: 'https://i.pinimg.com/1200x/0f/4d/c5/0f4dc5fb327160c7df3adf06d8d18c3c.jpg', username: 'Story 1', borderColor: 'purple' },
    { id: '2', avatar: 'https://i.pinimg.com/736x/23/94/c3/2394c33f4183d13cd97e3986438cfe1d.jpg', username: 'Story 2', borderColor: 'red' },
    { id: '3', avatar: 'https://i.pinimg.com/736x/af/98/66/af98662261a2b0b10b209075f10e9114.jpg', username: 'Story 3', borderColor: 'yellow' },
    { id: '4', avatar: 'https://i.pinimg.com/736x/85/d9/e6/85d9e6ec64c4b4c0bdba84e5a4195b63.jpg', username: 'Story 4', borderColor: 'green' },
    { id: '5', avatar: 'https://i.pinimg.com/1200x/cd/38/d2/cd38d24fd79ddefca0938f6e11540326.jpg', username: 'Story 5', borderColor: 'blue' },
    { id: '6', avatar: 'https://i.pinimg.com/1200x/64/8c/1c/648c1cd2263998c294a71126316c1b87.jpg', username: 'Story 6', borderColor: 'purple' },
    { id: '7', avatar: 'https://i.pinimg.com/1200x/16/9a/08/169a084ca3e2985ddf4e5b91716f5d63.jpg', username: 'Story 7', borderColor: 'red' },
  ]

  const getBorderColor = (color?: string) => {
    const colors: Record<string, string> = {
      purple: '#9b59b6',
      red: '#e74c3c',
      yellow: '#f1c40f',
      green: '#2ecc71',
      blue: '#3498db',
    }
    return color ? colors[color] : '#6a6a6a'
  }

  return (
    <div className="stories">
      <div className="story-item story-add">
        <div className="story-avatar story-add-avatar">
          <span className="story-add-icon">+</span>
        </div>
      </div>
      {stories.map((story) => (
        <div key={story.id} className="story-item">
          <div
            className="story-avatar story-with-border"
            style={{
              backgroundImage: story.avatar ? `url(${story.avatar})` : 'none',
              backgroundColor: story.avatar ? 'transparent' : '#4a4a4a',
              borderColor: getBorderColor(story.borderColor),
            }}
          >
            {!story.avatar && (
              <span className="story-placeholder">
          
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export default Stories


