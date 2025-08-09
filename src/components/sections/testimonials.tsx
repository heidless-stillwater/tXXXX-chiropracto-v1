import Image from "next/image";
import { Star } from "lucide-react";
import type { Testimonial } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials: Testimonial[] = [
  {
    quote: "After just a few sessions, the chronic back pain I've had for years is finally gone. The team at ChiroLife Hub is incredibly knowledgeable and caring. I can't recommend them enough!",
    name: "Sarah Johnson",
    title: "Marketing Manager",
    avatar: "https://placehold.co/100x100.png",
    aiHint: "woman smiling",
  },
  {
    quote: "I was hesitant about chiropractic care, but the personalized approach here changed my mind. They took the time to understand my issues and created a plan that worked wonders for my neck stiffness.",
    name: "Michael Chen",
    title: "Software Engineer",
    avatar: "https://placehold.co/100x100.png",
    aiHint: "man professional",
  },
  {
    quote: "As an athlete, staying in top condition is crucial. ChiroLife Hub has been a game-changer for my performance and recovery. Their expertise is second to none.",
    name: "Emily Rodriguez",
    title: "Athlete",
    avatar: "https://placehold.co/100x100.png",
    aiHint: "woman athlete",
  },
    {
    quote: "The postural correction program completely transformed how I feel at my desk all day. I have more energy and zero of the nagging shoulder pain I used to accept as normal.",
    name: "David Lee",
    title: "Graphic Designer",
    avatar: "https://placehold.co/100x100.png",
    aiHint: "man glasses",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-12 md:py-24">
      <div className="container">
        <div className="text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
            What Our Clients Say
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            We're proud to have helped so many people on their journey to better health. Here's what some of them have to say.
          </p>
        </div>
        <Carousel
          opts={{ align: "start", loop: true }}
          className="w-full max-w-4xl mx-auto mt-12"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2">
                <div className="p-4">
                  <Card className="h-full flex flex-col justify-between shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex mb-4">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                        ))}
                      </div>
                      <p className="text-base text-muted-foreground italic">
                        "{testimonial.quote}"
                      </p>
                      <div className="flex items-center mt-6">
                        <Image
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          data-ai-hint={testimonial.aiHint}
                          width={48}
                          height={48}
                          className="rounded-full"
                        />
                        <div className="ml-4">
                          <p className="font-semibold text-foreground">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
