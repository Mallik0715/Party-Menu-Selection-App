
// import React from 'react'
// import { useLocation } from 'react-router-dom'
// import { Link } from 'react-router-dom'
// import { ArrowLeft } from 'lucide-react'

// const IngredientDetailScreen = () => {
//   const location = useLocation()
//   const { dish, ingredients } = location.state || {}

//   if (!dish) return <div className="p-4 text-center text-gray-500">Dish not found</div>

//   const imageUrl = dish.image || 'https://placehold.co/300x200/CCCCCC/FFFFFF?text=No+Image'

//   return (
//     <div className="min-h-screen bg-gray-50 pt-8 pb-20">
//       {/* Header */}
//       <div className="px-4 mb-6">
//         <Link to="/" className="flex items-center text-red-600 font-medium">
//           <ArrowLeft size={18} className="mr-1" />
//           Back to Menu
//         </Link>
//       </div>

//       {/* Hero Image */}
//       <div className="px-4 mb-4">
//         <img
//           src={imageUrl}
//           alt={dish.name}
//           className="w-full h-56 object-cover rounded-2xl shadow-lg"
//           onError={(e) => {
//             e.target.src = 'https://placehold.co/300x200/CCCCCC/FFFFFF?text=No+Image'
//           }}
//         />
//       </div>

//       {/* Title & Description */}
//       <div className="px-4 mb-6">
//         <h1 className="text-2xl font-bold text-gray-900">{dish.name}</h1>
//         <p className="text-gray-600 mt-2 text-sm">{dish.description}</p>
//         <div className="flex items-center mt-2">
//           <span className={`text-xs px-2 py-1 rounded-full ${dish.type === 'VEG' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'}`}>
//             {dish.type === 'VEG' ? '🌱 Veg' : '🍗 Non-Veg'}
//           </span>
//           <span className="text-xs text-gray-500 ml-2">{dish.mealType}</span>
//         </div>
//       </div>

//       {/* Ingredients Section */}
//       <div className="px-4 mb-6">
//         <h2 className="text-lg font-bold text-gray-800 mb-3">Ingredients</h2>
//         <div className="space-y-2">
//           {ingredients.map((item, index) => (
//             <div key={index} className="flex justify-between items-center p-3 bg-white rounded-xl shadow-sm">
//               <span className="text-gray-700">{item.name}</span>
//               <span className="text-gray-600 font-medium">{item.quantity}</span>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   )
// }

// export default IngredientDetailScreen



import React from 'react'
import { useLocation } from 'react-router-dom'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

const IngredientDetailScreen = () => {
  const location = useLocation()
  const { dish, ingredients } = location.state || {}

  if (!dish) return <div className="p-4 text-center text-gray-500">Dish not found</div>

  const imageUrl = dish.image || 'https://placehold.co/300x200/CCCCCC/FFFFFF?text=No+Image'

  return (
    <div className="min-h-screen bg-gray-50 pt-8 pb-20">
      {/* Header */}
      <div className="px-4 mb-6">
        <Link to="/" className="flex items-center text-blue-600 font-medium">
          <ArrowLeft size={18} className="mr-1" />
          Back to Menu
        </Link>
      </div>

      {/* Hero Image */}
      <div className="px-4 mb-4">
        <img
          src={imageUrl}
          alt={dish.name}
          className="w-full h-56 object-cover rounded-2xl shadow-lg"
          onError={(e) => {
            e.target.src = 'https://placehold.co/300x200/CCCCCC/FFFFFF?text=No+Image'
          }}
        />
      </div>

      {/* Title & Description */}
      <div className="px-4 mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{dish.name}</h1>
        <p className="text-gray-600 mt-2 text-sm">{dish.description}</p>
        <div className="flex items-center mt-2">
          <span className={`text-xs px-2 py-1 rounded-full ${dish.type === 'VEG' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'}`}>
            {dish.type === 'VEG' ? '🌱 Veg' : '🍗 Non-Veg'}
          </span>
          <span className="text-xs text-gray-500 ml-2">{dish.mealType}</span>
        </div>
      </div>

      {/* Ingredients Section */}
      <div className="px-4 mb-6">
        <h2 className="text-lg font-bold text-gray-800 mb-3">Ingredients</h2>
        <div className="space-y-2">
          {ingredients.map((item, index) => (
            <div key={index} className="flex justify-between items-center p-3 bg-white rounded-xl shadow-sm">
              <span className="text-gray-700">{item.name}</span>
              <span className="text-gray-600 font-medium">{item.quantity}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default IngredientDetailScreen