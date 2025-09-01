
"use client"

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Play, Pause, MapPin, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

interface PackageVideoCardProps {
  id: string;
  title: string;
  description?: string;
  prices: {
    threeStar: number;
    fourStar: number;
    fiveStar: number;
  };
  videoUrl: string;
  destination?: string;
  className?: string;
}

export function PackageVideoCard({ id, title, description, prices, videoUrl, destination, className }: PackageVideoCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      if (isHovered) {
        video.play().catch(error => console.error("Video play failed:", error));
        setIsPlaying(true);
      } else {
        video.pause();
        setIsPlaying(false);
      }
    }
  }, [isHovered]);
  
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    video.addEventListener('play', onPlay);
    video.addEventListener('pause', onPause);
    return () => {
        if (video) {
            video.removeEventListener('play', onPlay);
            video.removeEventListener('pause', onPause);
        }
    }
  },[])

  return (
    <Link href={`/package/${id}`} className="block">
        <Card 
            className={cn("moving-border flex flex-col bg-card text-card-foreground overflow-hidden transition-all duration-300 h-full", className)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <CardHeader className="p-0 relative h-48">
                <video ref={videoRef} className="w-full h-full object-cover" muted loop playsInline>
                    <source src={videoUrl} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center transition-opacity duration-300">
                    {!isPlaying && <Play className="w-12 h-12 text-white/70" />}
                </div>
                {destination && (
                    <div className="absolute top-2 left-2 flex items-center gap-2 text-xs text-white font-medium bg-black/50 px-2 py-1 rounded-full">
                        <MapPin className="h-3 w-3" />
                        <span>{destination}</span>
                    </div>
                )}
            </CardHeader>
            <div className="p-4 flex flex-col flex-grow">
                <CardTitle className="text-xl font-bold">{title}</CardTitle>
                {description && <p className="text-muted-foreground mt-2 text-sm flex-grow">{description}</p>}
                <CardFooter className="flex items-center justify-between mt-4 p-0">
                <div>
                    <p className="text-sm text-muted-foreground">4-Star Package From</p>
                    <p className="text-2xl font-bold text-primary">${prices.fourStar.toLocaleString()}</p>
                </div>
                <Button>
                    View Details <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                </CardFooter>
            </div>
        </Card>
    </Link>
  );
}
