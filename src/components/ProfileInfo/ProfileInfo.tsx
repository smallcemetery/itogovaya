import RadarChart from './RadarChart'
import './ProfileInfo.css'

const ProfileInfo = () => {
  const chartData = {
    labels: ['January', 'February', 'March', 'April', 'May', 'June'],
    values: [65, 80, 45, 90, 70, 55], 
  }

  return (
    <div className="profile-info">
      <h2 className="profile-info-title">Информация:</h2>
      
      <div className="profile-info-chart">
        <RadarChart data={chartData} />
      </div>

      <div className="profile-info-details">
        <div className="profile-info-item">
          <span className="profile-info-label">Дата рождения:</span>
          <span className="profile-info-value">22.07.2005г</span>
        </div>

        <div className="profile-info-item">
          <span className="profile-info-label">@</span>
          <span className="profile-info-value">smallcemetery</span>
        </div>

        <div className="profile-info-item profile-info-description">
          <span className="profile-info-label">Описание:</span>
          <span className="profile-info-value">
           Кто прочтет это, тот лох
          </span>
        </div>
      </div>
    </div>
  )
}

export default ProfileInfo

