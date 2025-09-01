
'use client'

import { Marquee } from "@/components/marquee";
import { ReviewVideoCard } from "@/components/review-video-card";

const reviews = [
  {
    name: "Sarah L. - A Bali Dream",
    videoUrl: "https://videos.pexels.com/video-files/853877/853877-hd.mp4",
  },
  {
    name: "Mike P. - Maldives Magic",
    videoUrl: "https://videos.pexels.com/video-files/4494541/4494541-hd.mp4",
  },
  {
    name: "Jennifer C. - Sri Lanka Surprise",
    videoUrl: "https://videos.pexels.com/video-files/5589021/5589021-hd.mp4",
  },
  {
    name: "David R. - Dubai Done Right",
    videoUrl: "https://videos.pexels.com/video-files/3825433/3825433-hd.mp4",
  },
  {
    name: "Emily S. - Unforgettable India",
    videoUrl: "https://videos.pexels.com/video-files/4057842/4057842-hd.mp4",
  },
];

export function Reviews() {
  return (
    <section id="reviews" className="py-20 sm:py-32 bg-secondary/50 overflow-hidden">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Stories From Our Travelers</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            The greatest measure of our success is the joy of our clients. Watch their stories and see the unforgettable moments we helped create, straight from the source.
          </p>
        </div>
      </div>
      <div className="relative mt-12">
        <Marquee pauseOnHover className="[--duration:90s]">
            {reviews.map((review, index) => (
              <ReviewVideoCard key={index} {...review} />
            ))}
        </Marquee>
      </div>
    </section>
  );
}
