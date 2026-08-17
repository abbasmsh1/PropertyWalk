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
    image: 'from-slate-500 to-slate-700',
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
    image: 'from-emerald-700 to-teal-900',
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
    image: 'from-stone-500 to-stone-700',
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
    image: 'from-rose-900 to-stone-800',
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
    image: 'from-amber-700 to-stone-800',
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
    image: 'from-slate-600 to-indigo-950',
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
    <div className="min-h-screen bg-gray-50">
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
              <h2 className="text-4xl font-bold tracking-tight mb-2 text-gray-900">Featured properties</h2>
              <p className="text-gray-600">Explore our curated selection of luxury homes</p>
            </div>

            <div className="flex gap-3 mb-8">
              {['all', '2', '3', '4', '5'].map(val => (
                <button
                  key={val}
                  onClick={() => setFilter(val)}
                  aria-pressed={filter === val}
                  className={`px-5 py-2 rounded-full font-medium text-sm transition-colors ${
                    filter === val
                      ? 'bg-emerald-600 text-white'
                      : 'bg-white border border-gray-300 text-gray-700 hover:border-emerald-600 hover:text-emerald-700'
                  }`}
                >
                  {val === 'all' ? 'All' : `${val} beds`}
                </button>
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
