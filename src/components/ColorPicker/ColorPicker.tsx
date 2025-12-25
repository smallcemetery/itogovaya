import { useState, useRef, useEffect } from 'react'
import './ColorPicker.css'

interface ColorPickerProps {
  initialColor?: string
  onChange?: (color: string) => void
}

const ColorPicker = ({ initialColor = '#4a90e2', onChange }: ColorPickerProps) => {
  const [hue, setHue] = useState(210) 
  const [saturation, setSaturation] = useState(50)
  const [lightness, setLightness] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const hueSliderRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const width = canvas.width
    const height = canvas.height

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const h = hue
        const s = (x / width) * 100
        const l = 100 - (y / height) * 100
        ctx.fillStyle = `hsl(${h}, ${s}%, ${l}%)`
        ctx.fillRect(x, y, 1, 1)
      }
    }
  }, [hue])

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const newSaturation = (x / rect.width) * 100
    const newLightness = 100 - (y / rect.height) * 100

    setSaturation(newSaturation)
    setLightness(newLightness)
    updateColor(hue, newSaturation, newLightness)
  }

  const handleHueSliderClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const slider = hueSliderRef.current
    if (!slider) return

    const rect = slider.getBoundingClientRect()
    const x = e.clientX - rect.left
    const newHue = (x / rect.width) * 360
    setHue(newHue)
    updateColor(newHue, saturation, lightness)
  }

  const updateColor = (h: number, s: number, l: number) => {
    const color = `hsl(${h}, ${s}%, ${l}%)`
    onChange?.(color)
  }

  const currentColor = `hsl(${hue}, ${saturation}%, ${lightness}%)`

  return (
    <div className="color-picker-container">
      <div className="color-picker-main">
        <canvas
          ref={canvasRef}
          width={300}
          height={200}
          className="color-picker-canvas"
          onClick={handleCanvasClick}
        />
        <div
          className="color-picker-indicator"
          style={{
            left: `${saturation}%`,
            top: `${100 - lightness}%`,
            backgroundColor: currentColor,
          }}
        />
      </div>
      <div className="color-picker-hue-slider-container">
        <div
          ref={hueSliderRef}
          className="color-picker-hue-slider"
          onClick={handleHueSliderClick}
        >
          <div
            className="color-picker-hue-indicator"
            style={{ left: `${(hue / 360) * 100}%` }}
          />
        </div>
      </div>
    </div>
  )
}

export default ColorPicker

