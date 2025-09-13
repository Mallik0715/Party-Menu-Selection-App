
// import React from 'react'
// import { ShoppingCart } from 'lucide-react'

// const SelectionSummary = ({ totalSelected, categories }) => {
//   return (
//     <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-2xl z-30">
//       {/* Progress Bar */}
//       <div className="flex items-center mb-3">
//         <div className="flex-1 bg-gray-200 rounded-full h-1.5 mr-3">
//           <div
//             className="bg-red-600 h-1.5 rounded-full transition-all duration-300"
//             style={{ width: `${Math.min((totalSelected / 20) * 100, 100)}%` }}
//           ></div>
//         </div>
//         <span className="text-xs text-gray-600">{totalSelected} items</span>
//       </div>

//       {/* Summary Grid */}
//       <div className="grid grid-cols-4 gap-2 text-center mb-3">
//         {Object.entries(categories).map(([key, count]) => (
//           <div key={key} className="flex flex-col items-center">
//             <span className="text-xs font-medium text-red-600">{count}</span>
//             <span className="text-xs text-gray-500 capitalize">{key.toLowerCase()}</span>
//           </div>
//         ))}
//       </div>

//       {/* Primary Button */}
//       <button className="w-full bg-red-600 text-white py-4 rounded-2xl font-bold text-lg shadow-lg hover:bg-red-700 transition-all transform hover:scale-[1.02] flex items-center justify-center space-x-2">
//         <ShoppingCart size={20} />
//         Continue to Order ({totalSelected} Items)
//       </button>

//       <p className="text-center text-xs text-gray-500 mt-2">
//         Free delivery on orders above ₹300 • No cancellation after confirmation
//       </p>
//     </div>
//   )
// }

// export default SelectionSummary
import React from 'react'
import { ShoppingCart } from 'lucide-react'

const SelectionSummary = ({ totalSelected, categories }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg z-30">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-gray-600">Total Selected:</span>
        <div className="flex items-center">
          <ShoppingCart size={18} className="mr-1" />
          <span className="text-2xl font-bold text-green-600">{totalSelected}</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2 text-xs text-center mb-3">
        {Object.entries(categories).map(([key, count]) => (
          <div key={key} className="flex flex-col items-center">
            <span className="font-medium text-gray-800">{count}</span>
            <span className="text-gray-500 capitalize">{key.toLowerCase()}</span>
          </div>
        ))}
      </div>

      <button className="w-full bg-orange-500 text-white py-3 rounded-xl font-bold text-lg shadow-md hover:bg-orange-600 transition-all transform hover:scale-[1.02]">
        Continue
      </button>
    </div>
  )
}

export default SelectionSummary