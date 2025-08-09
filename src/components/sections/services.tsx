import type { Service } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { HeartPulse, Bone, Stethoscope, Repeat } from 'lucide-react';

const services: Service[] = [
  {
    icon: Bone,
    title: "Spinal Adjustments",
    description: "Gentle and precise adjustments to correct misalignments, restore proper function, and relieve nerve pressure."
  },
  {
    icon: HeartPulse,
    title: "Massage Therapy",
    description: "Therapeutic massage to release muscle tension, improve circulation, and complement your chiropractic care."
  },
  {
    icon: Stethoscope,
    title: "Posture Correction",
    description: "Personalized programs to correct postural imbalances, reducing chronic pain and preventing future issues."
  },
  {
    icon: Repeat,
    title: "Rehabilitative Exercises",
    description: "Custom exercise plans to strengthen supporting muscles, improve stability, and enhance long-term results."
  }
];

export function Services() {
  return (
    <section id="services" className="py-12 md:py-24">
      <div className="container">
        <div className="text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
            Our Comprehensive Services
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            We offer a wide range of services to address your unique health concerns and guide you on your path to wellness.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <Card key={service.title} className="text-center flex flex-col items-center p-6 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <CardHeader className="p-0">
                <div className="bg-primary/10 rounded-full p-4 mb-4 inline-flex">
                  <service.icon className="h-10 w-10 text-primary" />
                </div>
                <CardTitle className="font-headline text-xl font-bold">{service.title}</CardTitle>
              </CardHeader>
              <CardDescription className="mt-2 text-base">
                {service.description}
              </CardDescription>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
