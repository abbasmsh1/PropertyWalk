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
        <motion.div 
          className="flex items-center gap-2 text-2xl font-bold gradient-property"
          whileHover={{ scale: 1.05 }}
        >
          <Home size={28} />
          PropertyWalk
        </motion.div>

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

        <motion.button 
          className="bg-green-600 text-white px-6 py-2 rounded-lg font-semibold"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Contact Agent
        </motion.button>
      </div>
    </motion.header>
  )
}
