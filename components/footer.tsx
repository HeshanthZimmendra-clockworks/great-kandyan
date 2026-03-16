import Link from 'next/link'
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook, Twitter } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Hotel Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary-foreground rounded-lg flex items-center justify-center text-primary font-bold">
                K
              </div>
              <div className="text-sm font-bold">THE GRAND KANDYAN</div>
            </div>
            <p className="text-sm text-primary-foreground/80 mb-4">
              Experience luxury and comfort at The Grand Kandyan Hotel in the heart of Kandy, Sri Lanka.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-sm mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li>
              <li><Link href="/accommodation" className="hover:text-accent transition-colors">Rooms</Link></li>
              <li><Link href="/dining" className="hover:text-accent transition-colors">Restaurants</Link></li>
              <li><Link href="/facilities" className="hover:text-accent transition-colors">Facilities</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-sm mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/banquet" className="hover:text-accent transition-colors">Banquet & Events</Link></li>
              <li><Link href="/virtual-tour" className="hover:text-accent transition-colors">Virtual Tour</Link></li>
              <li><Link href="/gallery" className="hover:text-accent transition-colors">Gallery</Link></li>
              <li><Link href="/contact" className="hover:text-accent transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-sm mb-4">Contact</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <a href="tel:+94818088888" className="hover:text-accent transition-colors">+94 81 808 8888</a>
              </div>
              <div className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <a href="mailto:info@grandkandyan.com" className="hover:text-accent transition-colors">info@grandkandyan.com</a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <p>Kandy, Sri Lanka</p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/20 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Social Links */}
            <div className="flex gap-4">
              <a href="#" className="hover:text-accent transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-accent transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-accent transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="hover:text-accent transition-colors"><Linkedin className="w-5 h-5" /></a>
            </div>

            {/* Copyright */}
            <div className="text-sm text-primary-foreground/60 md:text-right">
              <p>&copy; {currentYear} The Grand Kandyan Hotel. All rights reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
