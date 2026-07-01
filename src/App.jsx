import { useEffect, useState } from 'react'
import PlantCard from './components/PlantCard.jsx'
import BanList from './components/BanList.jsx'
import './App.css'

const API_KEY = import.meta.env.VITE_APP_ACCESS_KEY
const MAX_ATTEMPTS = 40

function App() {
  const [plant, setPlant] = useState(null)
  const [bannedPlants, setBannedPlants] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const discoverPlant = async (currentBanList) => {
    setLoading(true)
    setError('')

    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
      const id = Math.floor(Math.random() * 3000) + 1
      if (currentBanList.some((banned) => banned.id === id)) continue

      try {
        const res = await fetch(
          `https://perenual.com/api/v2/species/details/${id}?key=${API_KEY}`
        )
        if (!res.ok) continue

        const data = await res.json()
        if (!data || !data.id || !data.common_name) continue

        const isBannedByName = currentBanList.some(
          (banned) => banned.name.toLowerCase() === data.common_name.toLowerCase()
        )
        if (isBannedByName) continue

        setPlant(data)
        setLoading(false)
        return
      } catch {
        continue
      }
    }

    setError('Could not find a plant, try again!')
    setLoading(false)
  }

  useEffect(() => {
    discoverPlant([])
  }, [])

  const handleBanName = () => {
    if (!plant) return
    setBannedPlants((prev) => {
      if (prev.some((banned) => banned.id === plant.id)) return prev
      return [...prev, { id: plant.id, name: plant.common_name }]
    })
  }

  const handleUnban = (id) => {
    setBannedPlants((prev) => prev.filter((banned) => banned.id !== id))
  }

  return (
    <div className="app-layout">
      <div className="discovery-section">
        <h1>Veni Vivi</h1>
        <p className="subheader">Discover your next Plant!</p>

        {error && <p className="error-text">{error}</p>}
        {plant && <PlantCard plant={plant} onBanName={handleBanName} />}

        <button
          className="discover-btn"
          onClick={() => discoverPlant(bannedPlants)}
          disabled={loading}
        >
          {loading ? 'Loading...' : 'Discover!'}
        </button>
      </div>

      <BanList bannedPlants={bannedPlants} onUnban={handleUnban} />
    </div>
  )
}

export default App
