import { Button } from "@/components/ui/button";

export function Cta() {
  return (
    <section id="cta" className="py-12 md:py-24 bg-primary/90 text-primary-foreground">
      <div className="container">
        <div className="text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">
            Ready to Start Your Journey to a Pain-Free Life?
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            Your first step towards better health is just a click away. Schedule your initial consultation today and let us help you achieve your wellness goals.
          </p>
          <Button asChild size="lg" className="mt-8 text-lg bg-primary-foreground text-primary hover:bg-primary-foreground/90">
            <a href="#contact">Book Your Consultation</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
