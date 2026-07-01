function BanList({ bannedPlants, onUnban }) {
  return (
    <div className="ban-list-section">
      <h2>Ban List</h2>
      <p className="ban-list-hint">Select an attribute in your listing to ban it</p>
      <div className="ban-list-items">
        {bannedPlants.map((plant) => (
          <button key={plant.id} className="ban-tag" onClick={() => onUnban(plant.id)}>
            {plant.name}
          </button>
        ))}
      </div>
    </div>
  )
}

export default BanList
