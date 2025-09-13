

// import React from 'react'

// const CategoryTabs = ({ activeCategory, onCategoryChange, dishCounts }) => {
//   const categories = [
//     { label: 'Starters', value: 'STARTER', icon: '🍽️' },
//     { label: 'Main Course', value: 'MAIN COURSE', icon: '🍛' },
//     { label: 'Sides', value: 'SIDES', icon: '🍚' },
//     { label: 'Desserts', value: 'DESSERT', icon: '🍰' },
//   ]

//   return (
//     <div className="flex overflow-x-auto py-3 px-4 space-x-3 scrollbar-hide bg-white shadow-sm sticky top-0 z-20">
//       {categories.map((cat) => (
//         <button
//           key={cat.value}
//           onClick={() => onCategoryChange(cat.value)}
//           className={`flex flex-col items-center min-w-[100px] p-2 rounded-xl transition-all duration-200 ${
//             activeCategory === cat.value
//               ? 'bg-red-600 text-white shadow-lg scale-105'
//               : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
//           }`}
//         >
//           <span className="text-lg mb-1">{cat.icon}</span>
//           <span className="text-xs font-medium">{cat.label}</span>
//           {dishCounts[cat.value] > 0 && (
//             <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
//               {dishCounts[cat.value]}
//             </span>
//           )}
//         </button>
//       ))}
//     </div>
//   )
// }

// export default CategoryTabs

import React from 'react'

const CategoryTabs = ({ activeCategory, onCategoryChange, dishCounts }) => {
  const categories = [
    { label: 'Starters', value: 'STARTER' },
    { label: 'Main Courses', value: 'MAIN COURSE' },
    { label: 'Sides', value: 'SIDES' },
    { label: 'Desserts', value: 'DESSERT' },
  ]

  return (
    <div className="flex overflow-x-auto py-2 px-4 space-x-2 scrollbar-hide">
      {categories.map((cat) => (
        <button
          key={cat.value}
          onClick={() => onCategoryChange(cat.value)}
          className={`px-4 py-1 rounded-full text-sm font-medium transition-colors ${
            activeCategory === cat.value
              ? 'bg-orange-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {cat.label}
          {dishCounts[cat.value] > 0 && (
            <span className="ml-1 text-xs bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center">
              {dishCounts[cat.value]}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}

export default CategoryTabs