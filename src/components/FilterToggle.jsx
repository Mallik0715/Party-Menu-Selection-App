import React from 'react'

const FilterToggle = ({ vegActive, nonVegActive, onToggle }) => {
  // Prevent both being off — if one is turned off and the other is also off, auto-enable the other
  const handleVegClick = () => {
    const newVegActive = !vegActive
    const newNonVegActive = nonVegActive
    // If turning off Veg and Non-Veg is also off → keep Non-Veg on
    if (!newVegActive && !newNonVegActive) {
      onToggle('NON-VEG') // ensure at least one is active
    }
    onToggle('VEG')
  }

  const handleNonVegClick = () => {
    const newNonVegActive = !nonVegActive
    const newVegActive = vegActive
    // If turning off Non-Veg and Veg is also off → keep Veg on
    if (!newNonVegActive && !newVegActive) {
      onToggle('VEG') // ensure at least one is active
    }
    onToggle('NON-VEG')
  }

  return (
    <div className="flex mx-4 mb-4 space-x-2">
      {/* Veg Button */}
      <button
        onClick={handleVegClick}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 flex items-center space-x-1 border-2 ${
          vegActive
            ? 'bg-green-100 border-green-300 text-green-800 shadow-sm'
            : 'bg-gray-100 border-gray-200 text-gray-600 hover:bg-gray-200'
        }`}
      >
        <span className={`w-2 h-2 rounded-full ${vegActive ? 'bg-green-500' : 'bg-gray-300'}`}></span>
        <span>Veg</span>
      </button>

      {/* Non-Veg Button */}
      <button
        onClick={handleNonVegClick}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 flex items-center space-x-1 border-2 ${
          nonVegActive
            ? 'bg-orange-100 border-orange-300 text-orange-800 shadow-sm'
            : 'bg-gray-100 border-gray-200 text-gray-600 hover:bg-gray-200'
        }`}
      >
        <span className={`w-2 h-2 rounded-full ${nonVegActive ? 'bg-orange-500' : 'bg-gray-300'}`}></span>
        <span>Non-Veg</span>
      </button>
    </div>
  )
}

export default FilterToggle