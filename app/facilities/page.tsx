'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Hero } from '@/components/hero'
import { AmenityCard } from '@/components/cards'
import { Dumbbell, Droplets, Wifi, Users, Trophy, Music } from 'lucide-react'

const facilities = [
  {
    icon: <Dumbbell className="w-12 h-12" />,
    title: 'Fitness Center',
    description: 'State-of-the-art gym with modern equipment, personal trainers, and yoga classes'
  },
  {
    icon: <Droplets className="w-12 h-12" />,
    title: 'Swimming Pool',
    description: 'Olympic-size pool with heated facilities and poolside bar service'
  },
  {
    icon: <Wifi className="w-12 h-12" />,
    title: 'Business Center',
    description: 'High-speed internet, meeting rooms, and complete business services'
  },
  {
    icon: <Users className="w-12 h-12" />,
    title: 'Concierge Service',
    description: '24/7 concierge to assist with reservations, tours, and special requests'
  },
  {
    icon: <Trophy className="w-12 h-12" />,
    title: 'Spa & Wellness',
    description: 'Full-service spa offering massages, treatments, and wellness programs'
  },
  {
    icon: <Music className="w-12 h-12" />,
    title: 'Entertainment',
    description: 'Live music, cultural performances, and evening entertainment programs'
  }
]

export default function FacilitiesPage() {
  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />

      <Hero
        title="Facilities & Amenities"
        subtitle="Everything You Need for a Perfect Stay"
        backgroundImage="/images/spa-featured.jpg"
      />

      <section className="py-20 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Premium Facilities
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We offer a comprehensive range of world-class facilities designed to enhance your stay.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {facilities.map((facility, idx) => (
              <AmenityCard
                key={idx}
                icon={facility.icon}
                title={facility.title}
                description={facility.description}
              />
            ))}
          </div>

          <div className="bg-card rounded-lg p-12 border border-border">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Additional Services</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-accent rounded-full" />
                    <span className="text-muted-foreground">Airport transportation</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-accent rounded-full" />
                    <span className="text-muted-foreground">Laundry and dry cleaning</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-accent rounded-full" />
                    <span className="text-muted-foreground">Car rental services</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-accent rounded-full" />
                    <span className="text-muted-foreground">Tour arrangements</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Guest Amenities</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-accent rounded-full" />
                    <span className="text-muted-foreground">Complimentary WiFi throughout</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-accent rounded-full" />
                    <span className="text-muted-foreground">Welcome beverages</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-accent rounded-full" />
                    <span className="text-muted-foreground">Newspapers and magazines</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-accent rounded-full" />
                    <span className="text-muted-foreground">Premium toiletries</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
