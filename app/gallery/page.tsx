'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Hero } from '@/components/hero'
import { X } from 'lucide-react'

const galleryImages = [
  { id: 1, src: '/images/gallery-1.jpg', alt: 'Hotel Lobby', category: 'Interior' },
  { id: 2, src: '/images/gallery-2.jpg', alt: 'Pool Area', category: 'Facilities' },
  { id: 3, src: '/images/gallery-3.jpg', alt: 'Guest Room', category: 'Rooms' },
  { id: 4, src: '/images/rooms-featured.jpg', alt: 'Suite', category: 'Rooms' },
  { id: 5, src: '/images/dining-featured.jpg', alt: 'Restaurant', category: 'Dining' },
  { id: 6, src: '/images/spa-featured.jpg', alt: 'Spa', category: 'Facilities' },
  { id: 7, src: '/images/banquet-featured.jpg', alt: 'Banquet Hall', category: 'Events' },
  { id: 8, src: '/images/hero-grand-kandyan.jpg', alt: 'Exterior', category: 'Exterior' },
]

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>('All')

  const categories = ['All', ...new Set(galleryImages.map(img => img.category))]
  const filteredImages = selectedCategory === 'All'
    ? galleryImages
    : galleryImages.filter(img => img.category === selectedCategory)

  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />

      <Hero
        title="Gallery"
        subtitle="Experience The Grand Kandyan"
        backgroundImage="/images/gallery-1.jpg"
      />

      <section className="py-20 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Our Gallery
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Take a visual journey through The Grand Kandyan and discover the beauty and luxury awaiting you.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card border border-border text-foreground hover:border-primary'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredImages.map((image) => (
              <div
                key={image.id}
                onClick={() => setSelectedImage(image.id)}
                className="relative h-64 rounded-lg overflow-hidden cursor-pointer group"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white font-semibold text-center opacity-0 group-hover:opacity-100 transition-opacity">
                    {image.alt}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
          <div className="relative max-w-5xl w-full h-screen md:h-auto max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
            <Image
              src={galleryImages.find(img => img.id === selectedImage)?.src || ''}
              alt="Full view"
              width={1200}
              height={800}
              className="w-full h-full object-contain"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 rounded-lg p-2 transition-colors"
            >
              <X className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>
      )}

      <Footer />
    </main>
  )
}
