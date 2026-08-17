import { motion } from 'framer-motion'
import { Bed, Bath, Ruler, Star, Video } from 'lucide-react'

export default function PropertyListing({ property, onClick }) {
  return (
    <motion.div
      onClick={onClick}
      className="card-shadow rounded-2xl overflow-hidden cursor-pointer group"
      whileHover={{ y: -8 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      viewport={{ once: true }}
    >
      <div className="relative h-64 overflow-hidden">
        <motion.div 
          className={`absolute inset-0 bg-gradient-to-br ${property.image}`}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6 }}
        />
        
        <motion.div 
          className="absolute top-4 left-4 bg-white px-4 py-2 rounded-full flex items-center gap-2 shadow-lg"
          whileHover={{ scale: 1.05 }}
        >
          <Video size={16} className="text-green-600" />
          <span className="text-sm font-semibold text-green-600">Virtual Tour</span>
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-lg font-bold text-gray-900">{property.title}</h3>
            <p className="text-sm text-gray-600">{property.location}</p>
          </div>
          <div className="flex items-center gap-1 bg-yellow-100 px-2 py-1 rounded-lg">
            <Star size={16} className="fill-yellow-500 text-yellow-500" />
            <span className="text-sm font-semibold text-gray-900">{property.rating}</span>
          </div>
        </div>

        <div className="mb-4 space-y-2">
          {property.features.map((feature, i) => (
            <motion.span 
              key={i}
              className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium inline-block mr-1"
              whileHover={{ scale: 1.05 }}
            >
              {feature}
            </motion.span>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4 py-4 border-y border-gray-200 mb-4">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-gray-700 font-semibold mb-1">
              <Bed size={16} /> {property.beds}
            </div>
            <p className="text-xs text-gray-600">Bedrooms</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-gray-700 font-semibold mb-1">
              <Bath size={16} /> {property.baths}
            </div>
            <p className="text-xs text-gray-600">Bathrooms</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-gray-700 font-semibold mb-1">
              <Ruler size={16} /> {(property.sqft / 1000).toFixed(1)}K
            </div>
            <p className="text-xs text-gray-600">Sqft</p>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Price</p>
            <p className="text-2xl font-bold gradient-property">${(property.price / 1000000).toFixed(1)}M</p>
          </div>
          <motion.button 
            className="bg-green-600 text-white px-6 py-2 rounded-lg font-semibold"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View Details
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}
