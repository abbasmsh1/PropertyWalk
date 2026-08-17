import { motion } from 'framer-motion'
import { MapPin, DollarSign } from 'lucide-react'

export default function Hero() {
  return (
    <motion.section 
      className="relative overflow-hidden py-20 px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="absolute inset-0 bg-emerald-50" />
      

      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.h1
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-gray-900"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.2, 0.9, 0.3, 1] }}
        >
          The home you keep<br /><span className="text-emerald-700">coming back to.</span>
        </motion.h1>

        <motion.p
          className="text-xl text-gray-700 mb-12 max-w-xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.5, ease: [0.2, 0.9, 0.3, 1] }}
        >
          Luxury properties with 3D virtual tours and interactive floor plans.
        </motion.p>

        <motion.div 
          className="bg-white rounded-2xl p-8 shadow-xl border border-emerald-100"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.22, duration: 0.5, ease: [0.2, 0.9, 0.3, 1] }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3">
              <MapPin className="text-emerald-700" size={20} />
              <input 
                type="text" 
                placeholder="Location" 
                className="bg-transparent outline-none font-medium w-full"
              />
            </div>
            <div className="flex items-center gap-3">
              <DollarSign className="text-emerald-700" size={20} />
              <select className="bg-transparent outline-none font-medium w-full">
                <option>All Prices</option>
                <option>Under $1M</option>
                <option>$1M - $3M</option>
                <option>$3M - $5M</option>
                <option>$5M+</option>
              </select>
            </div>
            <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg py-3 transition-colors">
              Search properties
            </button>
          </div>
        </motion.div>
      </div>
    </motion.section>
  )
}
