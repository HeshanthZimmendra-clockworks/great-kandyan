'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Hero } from '@/components/hero'
import { Button } from '@/components/ui/button'
import { MapPin } from 'lucide-react'

const tourLocations = [
  { id: 1, name: 'Hotel Entrance', heading: 0, pitch: 0 },
  { id: 2, name: 'Grand Lobby', heading: 45, pitch: 10 },
  { id: 3, name: 'Dining Area', heading: 90, pitch: 0 },
  { id: 4, name: 'Pool & Garden', heading: 135, pitch: -15 },
  { id: 5, name: 'Spa & Wellness', heading: 180, pitch: 10 },
  { id: 6, name: 'Conference Hall', heading: 225, pitch: 5 },
  { id: 7, name: 'Rooftop Terrace', heading: 270, pitch: -20 },
]

declare global {
  namespace google {
    namespace maps {
      interface StreetViewPanorama {
        setPosition(position: google.maps.LatLngLiteral): void
        setPov(pov: { heading: number; pitch: number; zoom: number }): void
        setZoom(zoom: number): void
      }
    }
  }
}

export default function VirtualTourPage() {
  const [selectedLocation, setSelectedLocation] = useState(1)

  const handleLocationChange = (locationId: number) => {
    setSelectedLocation(locationId)
    const location = tourLocations.find(loc => loc.id === locationId)
    if (location) {
      const panorama = (window as any).panorama
      if (panorama) {
        panorama.setPov({
          heading: location.heading,
          pitch: location.pitch,
          zoom: 1
        })
      }
    }
  }

  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />

      <Hero
        title="Virtual Tour"
        subtitle="Explore The Grand Kandyan from Home"
        backgroundImage="/images/hero-grand-kandyan.jpg"
      />

      <section className="py-20 px-4 bg-background">
        <div className="max-w-7xl mx-auto mb-12">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              360° Virtual Tour
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Take an immersive virtual tour of The Grand Kandyan Hotel. Click on the locations below to explore different areas.
            </p>
          </div>

          {/* Tour Viewer */}
          <div className="mb-8">
            <div className="relative h-96 md:h-[600px] bg-muted rounded-lg overflow-hidden border-2 border-border">
              <div
                id="pano"
                className="w-full h-full"
                style={{
                  background: `linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)`
                }}
              />
              <script
                async
                defer
                src={`https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || 'AIzaSyDummy'}`}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-white font-semibold mb-2">Interactive 360° Tour</p>
                  <p className="text-white/80 text-sm">To enable full 360° experience, add Google Street View API key</p>
                </div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              Use your mouse to drag and explore, or use the location buttons below to navigate to specific areas.
            </p>
          </div>

          {/* Location Buttons */}
          <div>
            <h3 className="text-xl font-bold text-foreground mb-6">Explore Locations</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {tourLocations.map((location) => (
                <button
                  key={location.id}
                  onClick={() => handleLocationChange(location.id)}
                  className={`p-4 rounded-lg border-2 transition-all flex items-center gap-3 ${
                    selectedLocation === location.id
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-card text-foreground border-border hover:border-primary'
                  }`}
                >
                  <MapPin className="w-5 h-5 flex-shrink-0" />
                  <span className="font-medium">{location.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Info Section */}
        <div className="bg-card rounded-lg p-12 border border-border">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6">About Our Virtual Tour</h3>
              <p className="text-muted-foreground mb-4">
                Experience the luxury and elegance of The Grand Kandyan Hotel from the comfort of your home. Our interactive 360° virtual tour allows you to explore every corner of our property, from guest rooms to dining areas and exclusive facilities.
              </p>
              <p className="text-muted-foreground">
                Navigate through different locations to get a complete sense of our world-class amenities and warm hospitality.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6">Tour Features</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-accent rounded-full mt-2" />
                  <span className="text-muted-foreground">360° panoramic views of all major areas</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-accent rounded-full mt-2" />
                  <span className="text-muted-foreground">Interactive navigation with smooth transitions</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-accent rounded-full mt-2" />
                  <span className="text-muted-foreground">Zoom in/out to see details</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-accent rounded-full mt-2" />
                  <span className="text-muted-foreground">Compatible with desktop and mobile devices</span>
                </li>
              </ul>
              <div className="mt-6">
                <a href="/contact">
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground w-full">
                    Contact Us for More Information
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
