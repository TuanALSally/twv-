
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import Image from "next/image";

const destinations = [
    {
      id: 'sri-lanka',
      name: "Sri Lanka",
      image: 'https://images.unsplash.com/photo-1590326815344-31b34a4a15ef?q=80&w=400'
    },
    {
      id: 'bali',
      name: "Bali",
      image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=400'
    },
    {
      id: 'maldives',
      name: "Maldives",
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=400'
    },
    {
      id: 'uae',
      name: "UAE",
      image: 'https://images.unsplash.com/photo-1522885973783-a9b0717293dc?q=80&w=400'
    },
    {
      id: 'india',
      name: "India",
      image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=400'
    }
]

export function MoreDestinations() {
  return (
    <section id="destinations" className="py-20 sm:py-32">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Explore Our World</h2>
          <p className="mt-4 text-lg text-muted-foreground">From sun-kissed beaches to ancient wonders, your next unforgettable journey starts here. Discover the destinations we specialize in.</p>
        </div>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {destinations.map((dest) => (
            <Link href="#" key={dest.id} className="group block">
              <Card className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 relative h-64">
                <Image
                  src={dest.image}
                  alt={dest.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  data-ai-hint={dest.name.toLowerCase()}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="relative h-full flex flex-col justify-end p-6">
                  <CardTitle className="text-2xl font-bold tracking-tight text-white">{dest.name}</CardTitle>
                </div>
              </Card>
            </Link>
          ))}
        </div>
        <div className="mt-12 text-center">
            <Button variant="outline" size="lg">Discover More Destinations</Button>
        </div>
      </div>
    </section>
  );
}
