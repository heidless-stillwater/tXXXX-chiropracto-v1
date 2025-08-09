import Image from "next/image";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section id="home" className="relative w-full h-[calc(100vh-80px)]">
      <Image
        src="https://placehold.co/1920x1080.png"
        alt="A modern chiropractic clinic interior"
        data-ai-hint="modern clinic"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
      <div className="relative h-full flex items-center justify-center">
        <div className="container text-center text-card-foreground">
          <div className="bg-card/60 backdrop-blur-sm rounded-xl p-8 max-w-3xl mx-auto">
            <h1 className="font-headline font-extrabold text-4xl md:text-6xl lg:text-7xl text-primary">
              Align Your Body, Align Your Life
            </h1>
            <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto font-semibold">
              Experience personalized chiropractic care designed to restore balance,
              relieve pain, and unlock your body's potential.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button asChild size="lg" className="text-lg px-8">
                <a href="#contact">Book an Appointment</a>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-8">
                <a href="#services">Our Services</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
