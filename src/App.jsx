
// import React, { useState } from 'react'
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
// import CategoryTabs from './components/Categories'
// import SearchBar from './components/SearchBar'
// import FilterToggle from './components/FilterToggle'
// import DishCard from './components/DishCard'
// import SelectionSummary from './components/Selection'
// import IngredientDetailScreen from './components/IngredientDetailScreen'
// import { dishes } from './data/dishes'
// import { ShoppingCart, User } from 'lucide-react'

// const App = () => {
//   const [activeCategory, setActiveCategory] = useState('STARTER')
//   const [searchTerm, setSearchTerm] = useState('')
//   const [vegActive, setVegActive] = useState(true)
//   const [nonVegActive, setNonVegActive] = useState(true)
//   const [selectedDishes, setSelectedDishes] = useState(new Set())

//   // Filter dishes based on category, search, and filters
//   const filteredDishes = dishes.filter((dish) => {
//     const matchesCategory = dish.mealType === activeCategory
//     const matchesSearch = dish.name.toLowerCase().includes(searchTerm.toLowerCase())
//     const matchesVeg = vegActive ? dish.type === 'VEG' : true
//     const matchesNonVeg = nonVegActive ? dish.type === 'NON-VEG' : true

//     return matchesCategory && matchesSearch && (matchesVeg || matchesNonVeg)
//   })

//   // Count selected dishes per category
//   const dishCounts = {
//     STARTER: 0,
//     'MAIN COURSE': 0,
//     DESSERT: 0,
//     SIDES: 0,
//   }

//   filteredDishes.forEach((dish) => {
//     if (selectedDishes.has(dish.id)) {
//       dishCounts[dish.mealType]++
//     }
//   })

//   const totalSelected = Array.from(selectedDishes).length

//   const handleToggleSelection = (dishId) => {
//     setSelectedDishes((prev) => {
//       const newSet = new Set(prev)
//       if (newSet.has(dishId)) {
//         newSet.delete(dishId)
//       } else {
//         newSet.add(dishId)
//       }
//       return newSet
//     })
//   }

//   return (
//     <Router>
//       <div className="min-h-screen bg-gray-50">
//         <Routes>
//           <Route
//             path="/"
//             element={
//               <>
//                 {/* Header */}
//                 <header className="bg-white shadow-sm sticky top-0 z-10 px-4 py-4">
//                   <div className="flex items-center justify-between">
//                     <h1 className="text-xl font-bold text-gray-900">ChefKart</h1>
//                     <div className="flex items-center space-x-2">
//                       <User size={20} className="text-gray-500" />
//                       <span className="text-sm text-gray-600">Party Mode</span>
//                     </div>
//                   </div>
//                 </header>

//                 {/* Search Bar */}
//                 <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

//                 {/* Category Tabs */}
//                 <CategoryTabs
//                   activeCategory={activeCategory}
//                   onCategoryChange={setActiveCategory}
//                   dishCounts={dishCounts}
//                 />

//                 {/* Filter Toggle */}
//                 <FilterToggle
//                   vegActive={vegActive}
//                   nonVegActive={nonVegActive}
//                   onToggle={(type) => {
//                     if (type === 'VEG') setVegActive(!vegActive)
//                     if (type === 'NON-VEG') setNonVegActive(!nonVegActive)
//                   }}
//                 />

//                 {/* Dish List */}
//                 <main className="px-4 pb-32">
//                   {filteredDishes.length === 0 ? (
//                     <div className="text-center py-12">
//                       <p className="text-gray-500">No dishes found. Try changing filters.</p>
//                     </div>
//                   ) : (
//                     <div className="space-y-4">
//                       {filteredDishes.map((dish) => (
//                         <DishCard
//                           key={dish.id}
//                           dish={dish}
//                           isSelected={selectedDishes.has(dish.id)}
//                           onToggleSelection={handleToggleSelection}
//                           ingredients={dish.ingredients}
//                         />
//                       ))}
//                     </div>
//                   )}
//                 </main>

//                 {/* Sticky Selection Summary */}
//                 <SelectionSummary
//                   totalSelected={totalSelected}
//                   categories={dishCounts}
//                 />
//               </>
//             }
//           />

//           <Route path="/ingredient" element={<IngredientDetailScreen />} />
//         </Routes>
//       </div>
//     </Router>
//   )
// }

// export default App





import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import CategoryTabs from './components/Categories'
import SearchBar from './components/SearchBar'
import FilterToggle from './components/FilterToggle'
import DishCard from './components/DishCard'
import SelectionSummary from './components/Selection'
import IngredientDetailScreen from './components/IngredientDetailScreen'
import { dishes } from './data/dishes'
import { ShoppingCart, User } from 'lucide-react'

const App = () => {
  const [activeCategory, setActiveCategory] = useState('STARTER')
  const [searchTerm, setSearchTerm] = useState('')
  const [vegActive, setVegActive] = useState(true)
  const [nonVegActive, setNonVegActive] = useState(true)
  const [selectedDishes, setSelectedDishes] = useState(new Set())

  // ✅ CORRECTED FILTER LOGIC — ONLY SHOW MATCHING TYPES
  const filteredDishes = dishes.filter((dish) => {
    const matchesCategory = dish.mealType === activeCategory
    const matchesSearch = dish.name.toLowerCase().includes(searchTerm.toLowerCase())
    
    // ✅ Only include dish if:
    // - It's VEG and Veg filter is ON, OR
    // - It's NON-VEG and Non-Veg filter is ON
    const matchesType =
      (vegActive && dish.type === 'VEG') ||
      (nonVegActive && dish.type === 'NON-VEG')

    return matchesCategory && matchesSearch && matchesType
  })

  // Count selected dishes per category
  const dishCounts = {
    STARTER: 0,
    'MAIN COURSE': 0,
    DESSERT: 0,
    SIDES: 0,
  }

  filteredDishes.forEach((dish) => {
    if (selectedDishes.has(dish.id)) {
      dishCounts[dish.mealType]++
    }
  })

  const totalSelected = Array.from(selectedDishes).length

  const handleToggleSelection = (dishId) => {
    setSelectedDishes((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(dishId)) {
        newSet.delete(dishId)
      } else {
        newSet.add(dishId)
      }
      return newSet
    })
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route
            path="/"
            element={
              <>
                {/* Header */}
                <header className="bg-white shadow-sm sticky top-0 z-10 px-4 py-4">
                  <div className="flex items-center justify-between">
                    <h1 className="text-xl font-bold text-gray-900">ChefKart</h1>
                    <div className="flex items-center space-x-2">
                      <User size={20} className="text-gray-500" />
                      <span className="text-sm text-gray-600">Party Mode</span>
                    </div>
                  </div>
                </header>

                {/* Search Bar */}
                <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

                {/* Category Tabs */}
                <CategoryTabs
                  activeCategory={activeCategory}
                  onCategoryChange={setActiveCategory}
                  dishCounts={dishCounts}
                />

                {/* Filter Toggle */}
                <FilterToggle
                  vegActive={vegActive}
                  nonVegActive={nonVegActive}
                  onToggle={(type) => {
                    if (type === 'VEG') setVegActive(!vegActive)
                    if (type === 'NON-VEG') setNonVegActive(!nonVegActive)
                  }}
                />

                {/* Dish List */}
                <main className="px-4 pb-32">
                  {filteredDishes.length === 0 ? (
                    <div className="text-center py-12">
                      <p className="text-gray-500">No dishes found. Try changing filters.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {filteredDishes.map((dish) => (
                        <DishCard
                          key={dish.id}
                          dish={dish}
                          isSelected={selectedDishes.has(dish.id)}
                          onToggleSelection={handleToggleSelection}
                          ingredients={dish.ingredients}
                        />
                      ))}
                    </div>
                  )}
                </main>

                {/* Sticky Selection Summary */}
                <SelectionSummary
                  totalSelected={totalSelected}
                  categories={dishCounts}
                />
              </>
            }
          />

          <Route path="/ingredient" element={<IngredientDetailScreen />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App