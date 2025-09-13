

// import React from 'react'
// import { useNavigate } from 'react-router-dom'
// import { ShoppingCart, Info, Plus } from 'lucide-react'

// const DishCard = ({ dish, isSelected, onToggleSelection, ingredients }) => {
//   const navigate = useNavigate()

//   const handleIngredientClick = () => {
//     navigate('/ingredient', { state: { dish, ingredients } })
//   }

//   const imageUrl = dish.image || 'https://placehold.co/300x200/CCCCCC/FFFFFF?text=No+Image'

//   return (
//     <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-4 hover:shadow-md transition-shadow">
//       <div className="flex items-start space-x-3">
//         {/* Image */}
//         <div className="relative w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden">
//           <img
//             src={imageUrl}
//             alt={dish.name}
//             className="w-full h-full object-cover"
//             onError={(e) => {
//               e.target.src = 'https://placehold.co/300x200/CCCCCC/FFFFFF?text=No+Image'
//             }}
//           />
//         </div>

//         {/* Details */}
//         <div className="flex-1 min-w-0">
//           <div className="flex items-center justify-between">
//             <h3 className="font-bold text-gray-900 text-sm leading-tight">{dish.name}</h3>
//             <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded-full font-medium">
//               ₹{Math.floor(Math.random() * 150) + 120}
//             </span>
//           </div>

//           <p className="text-gray-600 text-xs mt-1 line-clamp-2">{dish.description}</p>

//           <div className="flex items-center justify-between mt-3">
//             <div className="flex items-center space-x-1">
//               <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
//                 {dish.type === 'VEG' ? '🌱 Veg' : '🍗 Non-Veg'}
//               </span>
//               <span className="text-xs text-gray-500">{dish.mealType}</span>
//             </div>

//             <div className="flex items-center space-x-1">
//               <button
//                 onClick={handleIngredientClick}
//                 className="flex items-center text-blue-600 text-xs font-medium"
//               >
//                 <Info size={14} className="mr-1" />
//                 Ingredients
//               </button>

//               <button
//                 onClick={() => onToggleSelection(dish.id)}
//                 className={`flex items-center text-xs font-medium px-3 py-1 rounded-full transition-colors ${
//                   isSelected
//                     ? 'bg-red-600 text-white'
//                     : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
//                 }`}
//               >
//                 {isSelected ? (
//                   <>
//                     <ShoppingCart size={14} className="mr-1" />
//                     Added
//                   </>
//                 ) : (
//                   <>
//                     <Plus size={14} className="mr-1" />
//                     Add
//                   </>
//                 )}
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default DishCard

import React from 'react'
import { useNavigate } from 'react-router-dom' // ✅ Fixed: lowercase 'u'
import { ShoppingCart, Info, Plus } from 'lucide-react'

const DishCard = ({ dish, isSelected, onToggleSelection, ingredients }) => {
  const navigate = useNavigate() // ✅ Fixed: lowercase 'u'

  const handleIngredientClick = () => {
    navigate('/ingredient', { state: { dish, ingredients } })
  }

  const imageUrl = dish.image || 'https://placehold.co/300x200/CCCCCC/FFFFFF?text=No+Image'

  return (
    <div className="bg-white rounded-xl shadow-sm p-3 mb-3 border border-gray-100">
      <div className="flex items-start space-x-3">
        {/* Image */}
        <div className="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden">
          <img
            src={imageUrl}
            alt={dish.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = 'https://placehold.co/300x200/CCCCCC/FFFFFF?text=No+Image'
            }}
          />
        </div>

        {/* Details */}
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-gray-900 text-sm">{dish.name}</h3>
          <p className="text-gray-600 text-xs mt-1 line-clamp-2">{dish.description}</p>

          <div className="flex items-center mt-2">
            <button
              onClick={handleIngredientClick}
              className="flex items-center text-blue-600 text-xs font-medium underline"
            >
              <Info size={14} className="mr-1" />
              Ingredients
            </button>

            <button
              onClick={() => onToggleSelection(dish.id)}
              className={`flex items-center text-xs font-medium px-2 py-1 rounded-full transition-colors ml-auto ${
                isSelected
                  ? 'bg-red-600 text-white'
                  : 'bg-green-100 text-green-800 hover:bg-green-200'
              }`}
            >
              {isSelected ? (
                <>
                  <ShoppingCart size={14} className="mr-1" />
                  Added
                </>
              ) : (
                <>
                  <Plus size={14} className="mr-1" />
                  Add +
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DishCard