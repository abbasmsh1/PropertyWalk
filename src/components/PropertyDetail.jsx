import { motion } from 'framer-motion'
import { X, Bed, Bath, Ruler, MapPin, Phone, Mail } from 'lucide-react'

export default function PropertyDetail({ property, onClose }) {
  return (
    <motion.div 
      className="fixed inset-0 z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/50" />
      
      <motion.div 
        className="absolute inset-0 md:inset-auto md:right-0 md:top-0 md:h-full md:w-full md:max-w-2xl bg-white flex flex-col"
        initial={{ x: 400 }}
        animate={{ x: 0 }}
        exit={{ x: 400 }}
        onClick={e => e.stopPropagation()}
      >
        <div className="relative h-96 overflow-hidden">
          <div className={`absolute inset-0 bg-gradient-to-br ${property.image}`} />
          
          <motion.button 
            onClick={onClose}
            className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-lg hover:bg-gray-100 z-10"
            whileHover={{ scale: 1.1 }}
          >
            <X size={24} className="text-gray-900" />
          </motion.button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{property.title}</h1>
            <div className="flex items-center gap-2 text-gray-600">
              <MapPin size={18} />
              <span>{property.location}</span>
            </div>
          </div>

          <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-6">
            <p className="text-sm text-gray-600 mb-2">Asking Price</p>
            <p className="text-4xl font-bold text-emerald-800 tabular-nums">${(property.price / 1000000).toFixed(1)}M</p>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <div className="flex justify-center mb-2">
                <Bed className="text-emerald-700" />
              </div>
              <p className="text-2xl font-bold text-gray-900">{property.beds}</p>
              <p className="text-sm text-gray-600">Bedrooms</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <div className="flex justify-center mb-2">
                <Bath className="text-emerald-700" />
              </div>
              <p className="text-2xl font-bold text-gray-900">{property.baths}</p>
              <p className="text-sm text-gray-600">Bathrooms</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <div className="flex justify-center mb-2">
                <Ruler className="text-emerald-700" />
              </div>
              <p className="text-2xl font-bold text-gray-900">{property.sqft.toLocaleString()}</p>
              <p className="text-sm text-gray-600">Sqft</p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-900">Features</h3>
            <div className="grid grid-cols-2 gap-2">
              {property.features.map((feature, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-2 text-gray-700"
                  whileHover={{ x: 4 }}
                >
                  <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full" />
                  <span>{feature}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-900">Contact Agent</h3>
            <div className="space-y-3">
              <motion.button 
                className="w-full flex items-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-semibold justify-center transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
              >
                <Phone size={18} />
                Schedule a Tour
              </motion.button>
              <motion.button 
                className="w-full flex items-center gap-3 border border-emerald-600 text-emerald-700 px-6 py-3 rounded-lg font-semibold justify-center hover:bg-emerald-50 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mail size={18} />
                Send Inquiry
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
