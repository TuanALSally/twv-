
import { getAllPackages, getPackagesByDestination } from "@/lib/packages";
import { notFound } from "next/navigation";
import slugify from "slugify";
import { DestinationSpotlight } from "@/components/sections/destination-spotlight";
import { Header } from "@/components/sections/header";
import { AnimatedFooter } from "@/components/sections/animated-footer";

type DestinationPageProps = {
  params: {
    slug: string;
  };
};

const destinations = [
  {
    id: "sri-lanka",
    name: "Sri Lanka",
    description: "The Pearl of the Indian Ocean, Sri Lanka is a treasure trove of ancient ruins, stunning beaches, and lush tea plantations. A land of serendipity, it offers a diverse tapestry of experiences, from World Heritage sites to vibrant wildlife parks.",
    videoUrl: "https://videos.pexels.com/video-files/4038148/4038148-hd_1920_1080_30fps.mp4",
  },
  {
    id: "bali",
    name: "Bali",
    description: "The Island of the Gods, Bali is a spiritual haven renowned for its dramatic rice terraces, volcanic mountains, and a deeply rooted arts scene. This Indonesian paradise offers world-class surfing, serene yoga retreats, and ancient temples.",
    videoUrl: "https://videos.pexels.com/video-files/1796593/1796593-hd_1920_1080_25fps.mp4",
  },
  {
    id: "maldives",
    name: "Maldives",
    description: "The Maldives is the epitome of a tropical paradise, an archipelago renowned for luxurious overwater resorts, crystal-clear turquoise waters, and vibrant marine life. It's the ultimate destination for romance, relaxation, and underwater exploration.",
    videoUrl: "https://videos.pexels.com/video-files/2099495/2099495-hd_1920_1080_25fps.mp4",
  },
  {
    id: "uae",
    name: "UAE",
    description: "The United Arab Emirates is a futuristic marvel where modern architecture meets vast desert landscapes and unparalleled luxury. From the iconic skyline of Dubai to the cultural richness of Abu Dhabi, the UAE offers a unique blend of tradition and hyper-modernity.",
    videoUrl: "https://videos.pexels.com/video-files/3254013/3254013-hd_1920_1080_25fps.mp4",
  },
];

export async function generateStaticParams() {
    return destinations.map((dest) => ({
        slug: dest.id,
    }))
}

export default async function DestinationPage({ params }: DestinationPageProps) {
  const destination = destinations.find(d => d.id === params.slug);
  
  if (!destination) {
    notFound();
  }

  const packages = await getPackagesByDestination(destination.name);
  
  return (
    <div className="flex flex-col min-h-screen bg-background">
        <Header />
        <main className="flex-1">
            <DestinationSpotlight 
                destination={destination}
                packages={packages}
                reverseLayout={false}
            />
        </main>
        <AnimatedFooter />
    </div>
  )
}
