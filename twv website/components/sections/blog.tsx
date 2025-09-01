
'use client'

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

const blogPosts = [
  {
    title: "10 Sri Lankan Secrets The Guidebooks Don't Tell You",
    excerpt: "Ditch the crowds. We're revealing the hidden waterfalls, secret temples, and local haunts that make Sri Lanka unforgettable.",
    date: "October 26, 2023",
    author: "Elena Petrova",
    image: "https://picsum.photos/400/250",
    imageHint: "sri lanka landscape"
  },
  {
    title: "A Food Lover's Guide to Bali: Beyond the Nasi Goreng",
    excerpt: "Warning: may cause extreme hunger. From life-changing Babi Guling to the best coffee in Ubud, here's your culinary map.",
    date: "October 22, 2023",
    author: "Marcus Chen",
    image: "https://picsum.photos/400/250",
    imageHint: "bali food"
  },
  {
    title: "The Overwater Bungalow Dilemma: Which Maldives Resort Is Worth It?",
    excerpt: "They all look amazing, but which one is right for you? We break down the top resorts for romance, diving, and pure luxury.",
    date: "October 18, 2023",
    author: "Aisha Khan",
    image: "https://picsum.photos/400/250",
    imageHint: "maldives bungalow"
  },
  {
    title: "Dubai's New Frontiers: The Marvels Beyond the Burj Khalifa",
    excerpt: "Think you know Dubai's skyline? Think again. We explore the stunning structures that are redefining modern architecture.",
    date: "October 15, 2023",
    author: "Ben Carter",
    image: "https://picsum.photos/400/250",
    imageHint: "dubai skyline"
  },
];

export function Blog() {
  return (
    <section id="blog" className="py-20 sm:py-32">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">The Art of Travel, Demystified</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Fuel your wanderlust with insights from our experts. Our travelogues are your source for inspiration, practical tips, and stories from the road less traveled.
          </p>
        </div>
        <div className="mt-16 grid lg:grid-cols-4 gap-8">
          {blogPosts.map((post) => (
            <Card key={post.title} className="flex flex-col overflow-hidden transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-2 group">
               <CardHeader className="p-0">
                  <div className="overflow-hidden aspect-[16/10]">
                    <Image 
                      src={post.image} 
                      alt={post.title} 
                      width={400} 
                      height={250} 
                      className="object-cover w-full h-full transition-transform duration-500 ease-in-out group-hover:scale-110"
                      data-ai-hint={post.imageHint}
                    />
                  </div>
              </CardHeader>
              <CardContent className="p-6 flex-grow">
                 <p className="text-sm text-muted-foreground">{post.date} - By {post.author}</p>
                 <CardTitle className="mt-2 text-xl font-bold">{post.title}</CardTitle>
                <p className="mt-3 text-muted-foreground">{post.excerpt}</p>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button variant="link" className="px-0">
                  Read More <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
