import { motion } from 'framer-motion'
import { Search, Home } from 'lucide-react'

export default function Header() {
  return (
    <motion.header 
      className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-md"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xl font-bold tracking-tight text-gray-900">
          <span className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center">
            <Home size={17} className="text-white" />
          </span>
          PropertyWalk
        </div>

        <div className="flex-1 max-w-md mx-8">
          <div className="flex items-center bg-gray-100 rounded-lg px-4 py-2">
            <Search size={18} className="text-gray-500" />
            <input 
              type="text" 
              placeholder="Search locations..." 
              className="bg-transparent ml-3 outline-none w-full"
            />
          </div>
        </div>

        <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2 rounded-lg font-semibold text-sm transition-colors">
          Contact an agent
        </button>
      </div>
    </motion.header>
  )
}
