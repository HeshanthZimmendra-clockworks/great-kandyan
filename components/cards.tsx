import Image from 'next/image'

interface RoomCardProps {
  image: string
  title: string
  description: string
  features: string[]
  price: string
}

export function RoomCard({ image, title, description, features, price }: RoomCardProps) {
  return (
    <div className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow group">
      <div className="relative h-64 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-lg text-sm font-semibold">
          {price}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-foreground mb-2">{title}</h3>
        <p className="text-muted-foreground text-sm mb-4">{description}</p>
        <ul className="space-y-2">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-center gap-2 text-sm text-foreground">
              <span className="w-1.5 h-1.5 bg-primary rounded-full" />
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

interface AmenityCardProps {
  icon: React.ReactNode
  title: string
  description: string
}

export function AmenityCard({ icon, title, description }: AmenityCardProps) {
  return (
    <div className="bg-card rounded-lg p-6 text-center hover:shadow-lg transition-shadow group">
      <div className="flex justify-center mb-4 text-primary group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-foreground mb-2">{title}</h3>
      <p className="text-muted-foreground text-sm">{description}</p>
    </div>
  )
}

interface RestaurantCardProps {
  image: string
  name: string
  cuisine: string
  description: string
}

export function RestaurantCard({ image, name, cuisine, description }: RestaurantCardProps) {
  return (
    <div className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow group">
      <div className="relative h-56 overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <h3 className="text-xl font-bold mb-1">{name}</h3>
          <p className="text-sm text-gray-200">{cuisine}</p>
        </div>
      </div>
      <div className="p-4">
        <p className="text-muted-foreground text-sm">{description}</p>
      </div>
    </div>
  )
}
