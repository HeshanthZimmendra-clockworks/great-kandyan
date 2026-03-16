'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Hero } from '@/components/hero'
import { RoomCard, AmenityCard, RestaurantCard } from '@/components/cards'
import { Button } from '@/components/ui/button'
import { Droplets, Users, Wine, Camera, MapPin, Star } from 'lucide-react'

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <Hero
        title="Welcome to The Grand Kandyan Hotel"
        subtitle="Experience Luxury in the Heart of Sri Lanka"
        backgroundImage="/images/hero-grand-kandyan.jpg"
        ctaText="Book Your Stay"
        ctaHref="#contact"
      />

      {/* Featured Rooms Section */}
      <section className="py-20 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Exquisite Accommodations
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose from our collection of elegantly appointed rooms and suites, each designed for your comfort and luxury.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <RoomCard
              image="/images/rooms-featured.jpg"
              title="Deluxe Room"
              description="Spacious room with modern amenities and city views"
              features={["King bed", "Flat-screen TV", "Mini bar", "Marble bathroom"]}
              price="$180/night"
            />
            <RoomCard
              image="/images/rooms-featured.jpg"
              title="Suite Royale"
              description="Premium suite with separate living area and premium service"
              features={["King bed", "Living room", "Butler service", "Premium minibar"]}
              price="$280/night"
            />
            <RoomCard
              image="/images/rooms-featured.jpg"
              title="Presidential Suite"
              description="Exclusive suite with luxurious amenities and personalized service"
              features={["Master bedroom", "Private spa", "Concierge 24/7", "Premium dining"]}
              price="$450/night"
            />
          </div>

          <div className="text-center">
            <Link href="/accommodation">
              <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary/10">
                View All Rooms
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Dining Section */}
      <section className="py-20 px-4 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                World-Class Dining
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Indulge in culinary excellence at our award-winning restaurants, featuring international cuisine and local Sri Lankan specialties.
              </p>
              <Link href="/dining">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  Explore Our Restaurants
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <RestaurantCard
                image="/images/dining-featured.jpg"
                name="Le Jardin"
                cuisine="French"
                description="Classic French cuisine with modern twist"
              />
              <RestaurantCard
                image="/images/dining-featured.jpg"
                name="Spice Route"
                cuisine="Asian Fusion"
                description="Contemporary Asian flavors and traditions"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section className="py-20 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Premium Amenities
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover our comprehensive range of world-class facilities designed for your relaxation and enjoyment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <AmenityCard
              icon={<Droplets className="w-12 h-12" />}
              title="Spa & Wellness"
              description="Rejuvenate with our full-service spa and wellness center"
            />
            <AmenityCard
              icon={<Wine className="w-12 h-12" />}
              title="Wine Cellar"
              description="Curated collection of finest wines from around the world"
            />
            <AmenityCard
              icon={<Users className="w-12 h-12" />}
              title="Conference Halls"
              description="State-of-the-art venues for meetings and events"
            />
            <AmenityCard
              icon={<Camera className="w-12 h-12" />}
              title="Virtual Tour"
              description="Explore our hotel from the comfort of your home"
            />
          </div>

          <div className="text-center mt-12">
            <Link href="/virtual-tour">
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Take Virtual Tour
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Banquet & Events Section */}
      <section className="py-20 px-4 bg-secondary/10">
        <div className="max-w-7xl mx-auto">
          <div className="bg-card rounded-lg p-12 text-center">
            <MapPin className="w-16 h-16 mx-auto mb-6 text-primary" />
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Perfect Venue for Your Events
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
              Host your wedding, corporate event, or celebration in our stunning banquet halls and outdoor spaces.
            </p>
            <Link href="/banquet">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Plan Your Event
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Guest Testimonials
            </h2>
            <p className="text-lg text-muted-foreground">What our guests say about their experience</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-card rounded-lg p-8 border border-border">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 italic">
                  "Exceptional service, stunning location, and impeccable attention to detail. The Grand Kandyan is truly a world-class hotel. Our stay was absolutely unforgettable."
                </p>
                <div>
                  <p className="font-bold text-foreground">Guest {i}</p>
                  <p className="text-sm text-muted-foreground">Verified Guest</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
            Ready to Experience Luxury?
          </h2>
          <p className="text-lg text-primary-foreground/90 mb-8">
            Book your unforgettable stay at The Grand Kandyan Hotel today.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              Get in Touch
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
