import React from 'react'
import { Search } from 'lucide-react'

const SearchBar = ({ searchTerm, onSearchChange }) => {
  return (
    <div className="relative mx-4 mt-4 mb-6">
      <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
        <Search size={18} />
      </div>
      <input
        type="text"
        placeholder="Search for dishes, cuisines..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-gray-800 shadow-sm"
      />
    </div>
  )
}

export default SearchBar