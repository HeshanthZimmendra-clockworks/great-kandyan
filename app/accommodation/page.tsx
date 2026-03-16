'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Hero } from '@/components/hero'
import { RoomCard } from '@/components/cards'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

const rooms = [
  {
    id: 1,
    image: '/images/rooms-featured.jpg',
    title: 'Standard Room',
    description: 'Comfortable room perfect for business or leisure travelers',
    features: ['Single bed or double bed', 'Air conditioning', 'Flat-screen TV', 'Free WiFi', 'Marble bathroom'],
    price: '$120/night'
  },
  {
    id: 2,
    image: '/images/rooms-featured.jpg',
    title: 'Deluxe Room',
    description: 'Spacious room with modern amenities and city views',
    features: ['King bed', 'Flat-screen TV', 'Mini bar', 'Marble bathroom', 'City view balcony'],
    price: '$180/night'
  },
  {
    id: 3,
    image: '/images/rooms-featured.jpg',
    title: 'Suite Royale',
    description: 'Premium suite with separate living area and premium service',
    features: ['King bed', 'Living room', 'Butler service', 'Premium minibar', 'Luxury amenities'],
    price: '$280/night'
  },
  {
    id: 4,
    image: '/images/rooms-featured.jpg',
    title: 'Executive Suite',
    description: 'High-end suite with exclusive amenities and priority service',
    features: ['Master bedroom', 'Executive lounge access', 'Dining area', 'Premium bedding', 'Concierge service'],
    price: '$350/night'
  },
  {
    id: 5,
    image: '/images/rooms-featured.jpg',
    title: 'Presidential Suite',
    description: 'Exclusive suite with luxurious amenities and personalized service',
    features: ['Master bedroom', 'Private spa', 'Concierge 24/7', 'Premium dining', 'Personal assistant'],
    price: '$450/night'
  },
  {
    id: 6,
    image: '/images/rooms-featured.jpg',
    title: 'Penthouse Suite',
    description: 'Ultimate luxury with panoramic views and exclusive access',
    features: ['Multi-bedroom', 'Rooftop terrace', 'Private pool', 'Chef service', 'Premium everything'],
    price: '$600/night'
  }
]

export default function AccommodationPage() {
  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />

      <Hero
        title="Accommodation"
        subtitle="Choose Your Perfect Stay"
        backgroundImage="/images/rooms-featured.jpg"
      />

      <section className="py-20 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Our Room Collections
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Each room is uniquely designed with your comfort in mind, featuring premium amenities and impeccable service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rooms.map((room) => (
              <RoomCard
                key={room.id}
                image={room.image}
                title={room.title}
                description={room.description}
                features={room.features}
                price={room.price}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/contact">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Book Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
