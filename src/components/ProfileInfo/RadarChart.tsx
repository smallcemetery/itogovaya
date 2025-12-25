import './RadarChart.css'

interface RadarChartProps {
  data: {
    labels: string[]
    values: number[]
  }
}

const RadarChart = ({ data }: RadarChartProps) => {
  const { labels, values } = data
  const maxValue = Math.max(...values, 100)
  const centerX = 150
  const centerY = 150
  const radius = 100

  const getPoint = (index: number, value: number) => {
    const angle = (index * 2 * Math.PI) / labels.length - Math.PI / 2
    const distance = (value / maxValue) * radius
    const x = centerX + distance * Math.cos(angle)
    const y = centerY + distance * Math.sin(angle)
    return { x, y }
  }

  const createPath = () => {
    const points = values.map((value, index) => getPoint(index, value))
    const path = points
      .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`)
      .join(' ')
    return `${path} Z`
  }

  const createAxisLines = () => {
    return labels.map((_, index) => {
      const angle = (index * 2 * Math.PI) / labels.length - Math.PI / 2
      const x = centerX + radius * Math.cos(angle)
      const y = centerY + radius * Math.sin(angle)
      return (
        <line
          key={index}
          x1={centerX}
          y1={centerY}
          x2={x}
          y2={y}
          stroke="#3a3a3a"
          strokeWidth="1"
        />
      )
    })
  }

  const createCircles = () => {
    const circles = []
    for (let i = 1; i <= 5; i++) {
      const r = (radius / 5) * i
      circles.push(
        <circle
          key={i}
          cx={centerX}
          cy={centerY}
          r={r}
          fill="none"
          stroke="#3a3a3a"
          strokeWidth="1"
        />
      )
    }
    return circles
  }

  const getLabelPosition = (index: number) => {
    const angle = (index * 2 * Math.PI) / labels.length - Math.PI / 2
    const labelRadius = radius + 20
    const x = centerX + labelRadius * Math.cos(angle)
    const y = centerY + labelRadius * Math.sin(angle)
    return { x, y, angle }
  }

  return (
    <div className="radar-chart-container">
      <svg width="300" height="300" viewBox="0 0 300 300" className="radar-chart">
    
        {createCircles()}

        {createAxisLines()}

        <path
          d={createPath()}
          fill="#4a90e2"
          fillOpacity="0.3"
          stroke="#4a90e2"
          strokeWidth="2"
        />

        {values.map((value, index) => {
          const point = getPoint(index, value)
          return (
            <circle
              key={index}
              cx={point.x}
              cy={point.y}
              r="4"
              fill="#4a90e2"
            />
          )
        })}

        {labels.map((label, index) => {
          const { x, y, angle } = getLabelPosition(index)
          return (
            <text
              key={index}
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="radar-label"
              transform={`rotate(${(angle * 180) / Math.PI}, ${x}, ${y})`}
            >
              {label}
            </text>
          )
        })}
      </svg>
    </div>
  )
}

export default RadarChart

