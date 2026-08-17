import { useState } from 'react'
import { motion } from 'framer-motion'
import Header from './components/Header'
import Hero from './components/Hero'
import PropertyListing from './components/PropertyListing'
import PropertyDetail from './components/PropertyDetail'

const properties = [
  {
    id: 1,
    title: 'Modern Downtown Penthouse',
    location: 'San Francisco, CA',
    price: 2500000,
    beds: 3,
    baths: 2,
    sqft: 2800,
    image: 'from-blue-600 to-cyan-500',
    features: ['Smart Home', 'City View', 'Rooftop Deck'],
    rating: 4.9,
  },
  {
    id: 2,
    title: 'Luxury Beachfront Villa',
    location: 'Malibu, CA',
    price: 4200000,
    beds: 5,
    baths: 4,
    sqft: 6500,
    image: 'from-teal-600 to-green-500',
    features: ['Beach Access', 'Pool', 'Home Theater'],
    rating: 5.0,
  },
  {
    id: 3,
    title: 'Contemporary Mountain Home',
    location: 'Aspen, CO',
    price: 3800000,
    beds: 4,
    baths: 3.5,
    sqft: 5200,
    image: 'from-orange-600 to-red-500',
    features: ['Ski Access', 'Fireplace', 'Mountain View'],
    rating: 4.8,
  },
  {
    id: 4,
    title: 'Brooklyn Brownstone',
    location: 'Brooklyn, NY',
    price: 1900000,
    beds: 4,
    baths: 2.5,
    sqft: 3600,
    image: 'from-purple-600 to-pink-500',
    features: ['Historic', 'Backyard', 'Original Details'],
    rating: 4.7,
  },
  {
    id: 5,
    title: 'Miami Art Deco Mansion',
    location: 'Miami Beach, FL',
    price: 3100000,
    beds: 4,
    baths: 3,
    sqft: 4800,
    image: 'from-yellow-600 to-orange-500',
    features: ['Ocean View', 'Pool', 'Private Beach'],
    rating: 4.9,
  },
  {
    id: 6,
    title: 'Seattle Tech Hub Loft',
    location: 'Seattle, WA',
    price: 1650000,
    beds: 2,
    baths: 2,
    sqft: 2400,
    image: 'from-indigo-600 to-blue-500',
    features: ['City Center', 'Modern Amenities', '360 View'],
    rating: 4.6,
  },
]

export default function App() {
  const [selectedProperty, setSelectedProperty] = useState(null)
  const [filter, setFilter] = useState('all')

  const filteredProperties = filter === 'all' 
    ? properties 
    : properties.filter(p => p.beds === parseInt(filter))

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header />
      
      {selectedProperty ? (
        <PropertyDetail 
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
        />
      ) : (
        <>
          <Hero />
          
          <motion.section className="max-w-7xl mx-auto px-6 py-16">
            <div className="mb-12">
              <h2 className="text-4xl font-bold mb-2 gradient-property">Featured Properties</h2>
              <p className="text-gray-600">Explore our curated selection of luxury homes</p>
            </div>

            <div className="flex gap-3 mb-8">
              {['all', '2', '3', '4', '5'].map(val => (
                <motion.button
                  key={val}
                  onClick={() => setFilter(val)}
                  className={`px-6 py-2 rounded-lg font-medium transition-all ${
                    filter === val
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {val === 'all' ? 'All' : `${val} Beds`}
                </motion.button>
              ))}
            </div>

            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {filteredProperties.map((property) => (
                <PropertyListing 
                  key={property.id}
                  property={property}
                  onClick={() => setSelectedProperty(property)}
                />
              ))}
            </motion.div>
          </motion.section>
        </>
      )}
    </div>
  )
}
