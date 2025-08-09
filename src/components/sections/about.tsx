import Image from "next/image";
import { Button } from "@/components/ui/button";

export function About() {
  return (
    <section id="about" className="py-12 md:py-24 bg-card">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          <div className="order-2 md:order-1">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
              Your Partner in Health and Wellness
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              At ChiroLife Hub, we believe that true health comes from a body in balance. Our lead chiropractor is dedicated to providing compassionate, expert care tailored to your individual needs. With years of experience and a passion for helping others, we utilize state-of-the-art techniques to not only treat symptoms but to address the root cause of your discomfort.
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
              Our mission is to empower you with the knowledge and care needed to live a pain-free, active life. We are more than just chiropractors; we are your partners on the journey to optimal well-being.
            </p>
            <Button asChild size="lg" className="mt-8 text-lg">
              <a href="#contact">Meet the Team</a>
            </Button>
          </div>
          <div className="order-1 md:order-2">
            <div className="aspect-square relative rounded-lg overflow-hidden shadow-lg">
                <Image
                    src="https://placehold.co/600x600.png"
                    alt="Portrait of a friendly chiropractor"
                    data-ai-hint="friendly chiropractor"
                    fill
                    className="object-cover"
                />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
