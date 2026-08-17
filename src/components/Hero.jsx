import { motion } from 'framer-motion'
import { MapPin, DollarSign } from 'lucide-react'

export default function Hero() {
  return (
    <motion.section 
      className="relative overflow-hidden py-20 px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-green-50 via-emerald-50 to-teal-50" />
      
      <motion.div 
        className="absolute inset-0"
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 8 }}
      >
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-green-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-200/30 rounded-full blur-3xl" />
      </motion.div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.h1 
          className="text-6xl md:text-7xl font-bold mb-6 gradient-property"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Find Your Dream Home
        </motion.h1>

        <motion.p 
          className="text-xl text-gray-700 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          Explore luxury properties with 3D virtual tours and interactive floor plans
        </motion.p>

        <motion.div 
          className="bg-white rounded-2xl p-8 shadow-2xl"
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.6, type: 'spring' }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3">
              <MapPin className="text-green-600" size={20} />
              <input 
                type="text" 
                placeholder="Location" 
                className="bg-transparent outline-none font-medium w-full"
              />
            </div>
            <div className="flex items-center gap-3">
              <DollarSign className="text-green-600" size={20} />
              <select className="bg-transparent outline-none font-medium w-full">
                <option>All Prices</option>
                <option>Under $1M</option>
                <option>$1M - $3M</option>
                <option>$3M - $5M</option>
                <option>$5M+</option>
              </select>
            </div>
            <motion.button 
              className="bg-green-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Search Properties
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.section>
  )
}
