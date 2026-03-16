'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Hero } from '@/components/hero'
import { RestaurantCard, AmenityCard } from '@/components/cards'
import { Button } from '@/components/ui/button'
import { Wine, Users, Clock } from 'lucide-react'
import Link from 'next/link'

const restaurants = [
  {
    id: 1,
    image: '/images/dining-featured.jpg',
    name: 'Le Jardin',
    cuisine: 'French',
    description: 'Classic French haute cuisine with a modern twist. Fine dining experience in an elegant ambiance.'
  },
  {
    id: 2,
    image: '/images/dining-featured.jpg',
    name: 'Spice Route',
    cuisine: 'Asian Fusion',
    description: 'Contemporary Asian flavors blending traditional recipes with modern culinary techniques.'
  },
  {
    id: 3,
    image: '/images/dining-featured.jpg',
    name: 'The Terrace Grill',
    cuisine: 'International',
    description: 'Alfresco dining with international menu overlooking the city, perfect for romantic evenings.'
  },
  {
    id: 4,
    image: '/images/dining-featured.jpg',
    name: 'Kandy Kitchen',
    cuisine: 'Sri Lankan',
    description: 'Authentic Sri Lankan cuisine celebrating local flavors and traditional cooking methods.'
  }
]

export default function DiningPage() {
  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />

      <Hero
        title="Dining Experiences"
        subtitle="Culinary Excellence at Every Meal"
        backgroundImage="/images/dining-featured.jpg"
      />

      <section className="py-20 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              World-Class Restaurants
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience exceptional dining at our award-winning restaurants, each offering a unique culinary journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {restaurants.map((restaurant) => (
              <RestaurantCard
                key={restaurant.id}
                image={restaurant.image}
                name={restaurant.name}
                cuisine={restaurant.cuisine}
                description={restaurant.description}
              />
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-20">
            <AmenityCard
              icon={<Clock className="w-12 h-12" />}
              title="24-Hour Room Service"
              description="Enjoy in-room dining at any time with our comprehensive menu"
            />
            <AmenityCard
              icon={<Wine className="w-12 h-12" />}
              title="Premium Wine Selection"
              description="Curated collection of wines from prestigious vineyards worldwide"
            />
            <AmenityCard
              icon={<Users className="w-12 h-12" />}
              title="Private Dining"
              description="Intimate settings for special occasions and private celebrations"
            />
          </div>

          <div className="text-center">
            <Link href="/contact">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Make a Reservation
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
