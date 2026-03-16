'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Hero } from '@/components/hero'
import { AmenityCard } from '@/components/cards'
import { Button } from '@/components/ui/button'
import { Heart, Users, Briefcase, Wine } from 'lucide-react'
import Link from 'next/link'

const eventSpaces = [
  {
    icon: <Heart className="w-12 h-12" />,
    title: 'Wedding Ceremonies',
    description: 'Create unforgettable memories with our magnificent venues and dedicated event planning'
  },
  {
    icon: <Users className="w-12 h-12" />,
    title: 'Private Functions',
    description: 'Intimate gatherings and celebrations with personalized service and custom menus'
  },
  {
    icon: <Briefcase className="w-12 h-12" />,
    title: 'Corporate Events',
    description: 'Professional conference spaces with state-of-the-art technology and catering'
  },
  {
    icon: <Wine className="w-12 h-12" />,
    title: 'Gala Dinners',
    description: 'Sophisticated evening events with fine dining and entertainment'
  }
]

export default function BanquetPage() {
  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />

      <Hero
        title="Banquet & Events"
        subtitle="Perfect Venues for Your Special Occasions"
        backgroundImage="/images/banquet-featured.jpg"
      />

      <section className="py-20 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Celebrate in Style
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From intimate gatherings to grand celebrations, we offer the perfect venue and services for your memorable event.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {eventSpaces.map((space, idx) => (
              <AmenityCard
                key={idx}
                icon={space.icon}
                title={space.title}
                description={space.description}
              />
            ))}
          </div>

          <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-6">Our Venues</h3>
                <ul className="space-y-4">
                  <li>
                    <h4 className="font-bold text-foreground mb-2">Grand Ballroom</h4>
                    <p className="text-muted-foreground text-sm">Seats up to 500 guests with elegant décor and state-of-the-art facilities</p>
                  </li>
                  <li>
                    <h4 className="font-bold text-foreground mb-2">Crystal Hall</h4>
                    <p className="text-muted-foreground text-sm">Intimate setting for 100-200 guests with premium finishes</p>
                  </li>
                  <li>
                    <h4 className="font-bold text-foreground mb-2">Garden Terrace</h4>
                    <p className="text-muted-foreground text-sm">Outdoor venue with scenic views, perfect for ceremonies</p>
                  </li>
                  <li>
                    <h4 className="font-bold text-foreground mb-2">Meeting Rooms</h4>
                    <p className="text-muted-foreground text-sm">Multiple rooms for breakout sessions and private dinners</p>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-6">Services Offered</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full" />
                    <span className="text-muted-foreground">Professional event planning and coordination</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full" />
                    <span className="text-muted-foreground">Customized catering and menu options</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full" />
                    <span className="text-muted-foreground">Audio/visual and technical support</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full" />
                    <span className="text-muted-foreground">Decoration and floral arrangements</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full" />
                    <span className="text-muted-foreground">On-site accommodation for guests</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full" />
                    <span className="text-muted-foreground">Transportation services available</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link href="/contact">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Plan Your Event
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
