import './PlantCard.css'

function normalizeSunlight(sunlight) {
  const value = Array.isArray(sunlight) ? sunlight[0] : sunlight
  if (!value) return 'Unknown Sunlight'
  const s = value.toLowerCase()
  if (s.includes('full sun')) return 'High Sunlight'
  if (s.includes('part shade') || s.includes('sun_part_shade')) return 'Medium Sunlight'
  if (s.includes('full shade')) return 'Low Sunlight'
  if (s.includes('shade')) return 'Low Sunlight'
  if (s.includes('sun')) return 'High Sunlight'
  return 'Medium Sunlight'
}

function normalizeWatering(watering) {
  if (!watering) return 'Unknown Watering'
  const w = watering.toLowerCase()
  if (w === 'frequent') return 'High Watering'
  if (w === 'average') return 'Medium Watering'
  if (w === 'minimum') return 'Low Watering'
  return 'Medium Watering'
}

function normalizeIndoor(indoor) {
  return indoor ? 'Indoor' : 'Outdoor'
}

function PlantCard({ plant, onBanName }) {
  const imageUrl = plant.default_image?.regular_url || plant.default_image?.thumbnail

  return (
    <div className="plant-card">
      <h2 className="plant-name-header">{plant.common_name}</h2>

      <div className="plant-tags">
        <button className="plant-tag plant-tag-clickable" onClick={onBanName}>
          {plant.common_name}
        </button>
        <button className="plant-tag" type="button">
          {normalizeSunlight(plant.sunlight)}
        </button>
        <button className="plant-tag" type="button">
          {normalizeWatering(plant.watering)}
        </button>
        <button className="plant-tag" type="button">
          {normalizeIndoor(plant.indoor)}
        </button>
      </div>

      {imageUrl ? (
        <img className="plant-image" src={imageUrl} alt={plant.common_name} />
      ) : (
        <div className="plant-image plant-image-placeholder">🌱 No image available</div>
      )}
    </div>
  )
}

export default PlantCard
