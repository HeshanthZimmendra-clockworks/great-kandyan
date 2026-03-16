import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

interface HeroProps {
  title: string
  subtitle?: string
  backgroundImage?: string
  ctaText?: string
  ctaHref?: string
}

export function Hero({ title, subtitle, backgroundImage, ctaText, ctaHref }: HeroProps) {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Image */}
      {backgroundImage && (
        <Image
          src={backgroundImage}
          alt="Hero background"
          fill
          className="object-cover"
          priority
        />
      )}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight text-balance">
          {title}
        </h1>
        {subtitle && (
          <p className="text-xl md:text-2xl text-gray-100 mb-8 font-light text-balance">
            {subtitle}
          </p>
        )}
        {ctaText && ctaHref && (
          <Link href={ctaHref}>
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              {ctaText}
            </Button>
          </Link>
        )}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-white rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}
