import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, Mail, MapPin, Globe } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-12 md:py-24 bg-card">
      <div className="container">
        <div className="text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
            Get In Touch
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            We're here to help you on your path to wellness. Reach out to us to schedule an appointment or to ask any questions you may have.
          </p>
        </div>

        <div className="mt-12 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle className="font-headline">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-lg">
                    <a href="https://www.google.com/maps/search/?api=1&amp;query=Woodberry+Down,+London+N4+2TG" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 hover:text-primary transition-colors">
                        <MapPin className="h-6 w-6 text-primary" />
                        <span>Woodberry Down, London N4 2TG</span>
                    </a>
                     <a href="tel:1234567890" className="flex items-center gap-4 hover:text-primary transition-colors">
                        <Phone className="h-6 w-6 text-primary" />
                        <span>1234 567 890</span>
                    </a>
                    <a href="mailto:test@test.com" className="flex items-center gap-4 hover:text-primary transition-colors">
                        <Mail className="h-6 w-6 text-primary" />
                        <span>test@test.com</span>
                    </a>
                    <a href="https://website.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 hover:text-primary transition-colors">
                        <Globe className="h-6 w-6 text-primary" />
                        <span>website.com</span>
                    </a>
                </CardContent>
            </Card>

            <div className="rounded-lg overflow-hidden shadow-lg">
                 <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2480.208197171439!2d-0.0888!3d51.5658!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761c1aaaaaaaab%3A0x48f5286e6b52044!2sWoodberry%20Down%2C%20London%20N4%202TG%2C%20UK!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
                    width="100%"
                    height="100%"
                    style={{ border: 0, minHeight: '300px' }}
                    allowFullScreen="false"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Clinic Location"
                ></iframe>
            </div>
        </div>
      </div>
    </section>
  );
}
