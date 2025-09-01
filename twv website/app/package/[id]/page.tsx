
import { notFound } from "next/navigation";
import Image from "next/image";
import { getPackageById, getPackagesByDestination, getAllPackages } from "@/lib/packages";
import { Header } from "@/components/sections/header";
import { AnimatedFooter } from "@/components/sections/animated-footer";
import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowRight, XCircle, Star } from "lucide-react";
import { ItineraryItem } from "@/components/itinerary-item";
import { Marquee } from "@/components/marquee";
import { PackageVideoCard } from "@/components/package-video-card";
import { BookingForm } from "@/components/booking-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

type PackagePageProps = {
  params: {
    id: string;
  };
};

export async function generateStaticParams() {
  const packages = await getAllPackages();
  return packages.map((pkg) => ({
    id: pkg.id,
  }));
}

export default async function PackagePage({ params }: PackagePageProps) {
  const pkg = await getPackageById(params.id);
  
  if (!pkg) {
    notFound();
  }
  
  const relatedPackages = (await getPackagesByDestination(pkg?.destination || "")).filter(p => p.id !== pkg?.id);

  const pricingTiers = [
      { stars: 5, price: pkg.prices.fiveStar, label: "Luxury" },
      { stars: 4, price: pkg.prices.fourStar, label: "Premium" },
      { stars: 3, price: pkg.prices.threeStar, label: "Comfort" }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <section className="relative h-[60vh] w-full overflow-hidden">
             <video
                src={pkg.heroVideoUrl}
                autoPlay
                loop
                muted
                playsInline
                className="absolute top-0 left-0 w-full h-full object-cover -z-10"
            />
            <div className="absolute inset-0 bg-black/50 z-0"></div>
            <div className="container relative z-10 flex flex-col items-center justify-center h-full text-center text-white">
                <div className="bg-black/20 p-8 rounded-lg">
                    <h1 className="text-4xl font-black tracking-tight sm:text-5xl md:text-6xl lg:text-7xl font-headline uppercase">
                        {pkg.title}
                    </h1>
                    <p className="mt-6 max-w-2xl text-lg sm:text-xl text-white/90">
                       A {pkg.itinerary.length}-day journey through the wonders of {pkg.destination}.
                    </p>
                </div>
            </div>
        </section>

        <section className="py-20 sm:py-32 relative overflow-hidden">
           <video
              src="https://videos.pexels.com/video-files/4784340/4784340-hd_1920_1080_25fps.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="absolute top-0 left-0 w-full h-full object-cover -z-10"
          />
          <div className="absolute inset-0 bg-black/70 z-0"></div>
            <div className="container relative z-10">
                <div className="grid lg:grid-cols-3 gap-12 text-white">
                    <div className="lg:col-span-2">
                        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Your Adventure Itinerary</h2>
                        <p className="mt-4 text-lg text-white/80">{pkg.description}</p>
                        <div className="mt-8 relative space-y-4 before:absolute before:inset-y-0 before:w-px before:bg-white/20 before:left-6">
                            {pkg.itinerary.map((day, index) => (
                                <ItineraryItem key={day.day} day={day} index={index} />
                            ))}
                        </div>
                    </div>
                    <aside className="lg:col-span-1">
                        <div className="sticky top-24">
                           <Card className="p-6 rounded-lg bg-black/30 backdrop-blur-sm text-white">
                                <CardHeader className="p-0 mb-6 text-center">
                                    <CardTitle className="text-2xl font-bold">Pricing Tiers</CardTitle>
                                </CardHeader>
                                <CardContent className="p-0 space-y-4">
                                   {pricingTiers.map(tier => (
                                       <div key={tier.stars} className="flex items-center justify-between p-3 rounded-md bg-white/10">
                                           <div>
                                               <div className="flex items-center">
                                                   {Array.from({ length: tier.stars }).map((_, i) => <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />)}
                                               </div>
                                               <p className="text-sm text-white/80">{tier.label} Stay</p>
                                           </div>
                                           <p className="text-xl font-bold">${tier.price.toLocaleString()}</p>
                                       </div>
                                   ))}
                                   <p className="text-xs text-center text-white/70 pt-2">Prices are per person, based on double occupancy.</p>
                                </CardContent>
                                <Separator className="my-6 bg-white/20" />
                                <BookingForm defaultDestination={pkg.destination}>
                                  <Button size="lg" className="w-full">
                                      Book This Tour <ArrowRight className="ml-2 h-5 w-5" />
                                  </Button>
                                </BookingForm>
                           </Card>
                        </div>
                    </aside>
                </div>
            </div>
        </section>
        
        <section className="py-20 sm:py-32 bg-background text-foreground">
             <div className="container grid lg:grid-cols-2 gap-12 items-start">
                 <div>
                    <h3 className="text-2xl font-bold mb-4">Tour Inclusions</h3>
                    <ul className="space-y-3 text-muted-foreground">
                        {pkg.inclusions.map(item => (
                           <li key={item.value} className="flex items-start gap-3"><CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-1" /><span>{item.value}</span></li>
                        ))}
                    </ul>
                 </div>
                 <div>
                    <h3 className="text-2xl font-bold mb-4">Exclusions</h3>
                    <ul className="space-y-3 text-muted-foreground">
                        {pkg.exclusions.map(item => (
                          <li key={item.value} className="flex items-start gap-3"><XCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-1" /><span>{item.value}</span></li>
                        ))}
                    </ul>
                 </div>
             </div>
        </section>


        <section className="py-20 sm:py-32 bg-secondary/50">
            <div className="container">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline text-center">Visual Diary of {pkg.destination}</h2>
                <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-4">
                    {pkg.gallery.map((image, index) => (
                         <div key={index} className="overflow-hidden rounded-lg aspect-w-4 aspect-h-3">
                            <Image
                                src={image.url}
                                alt={`Gallery image ${index + 1} for ${pkg.title}`}
                                width={400}
                                height={300}
                                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                                data-ai-hint={image.hint}
                            />
                         </div>
                    ))}
                </div>
            </div>
        </section>
        
        <section className="py-20 sm:py-32">
          <div className="container">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Terms & Conditions</h2>
              <div className="mt-6 prose prose-lg text-muted-foreground max-w-none">
                  <p>A deposit of 30% is required to confirm your booking. The remaining balance is due 60 days before departure. Cancellations made more than 60 days prior to departure will receive a full refund of the deposit. Cancellations made between 30 and 60 days will forfeit the deposit. Cancellations made within 30 days are non-refundable. We highly recommend purchasing comprehensive travel insurance. Prices are per person, based on double occupancy, and are subject to change without notice. All travelers must have a valid passport.</p>
              </div>
          </div>
        </section>

        {relatedPackages.length > 0 && (
           <section className="py-20 sm:py-32 bg-secondary/50">
            <div className="container">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline text-center">Other Packages in {pkg.destination}</h2>
            </div>
            <div className="mt-12">
                <Marquee pauseOnHover className="[--duration:30s]">
                  {relatedPackages.map((relatedPkg) => (
                    <PackageVideoCard
                      key={relatedPkg.id}
                      {...relatedPkg}
                      className="w-80 mx-4"
                    />
                  ))}
                </Marquee>
              </div>
          </section>
        )}

      </main>
      <AnimatedFooter />
    </div>
  );
}
