import { Code, Palette, Monitor } from "lucide-react";

const services = [
  {
    icon: Code,
    title: "Full Stack Development",
    description: "End-to-end development of robust and scalable web applications using modern technologies and best practices."
  },
  {
    icon: Palette,
    title: "UI Design",
    description: "Clean, intuitive, and user-friendly interfaces that provide exceptional user experiences across all devices."
  },
  {
    icon: Monitor,
    title: "Web Design",
    description: "Modern, responsive designs optimized for performance and accessibility, ensuring an optimal user experience."
  }
];

export function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive solutions for your digital needs, from concept to deployment
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div 
                key={service.title}
                className="group bg-card p-8 rounded-xl shadow-soft border hover:shadow-hover transition-all duration-300 hover:-translate-y-2"
              >
                <div className="bg-primary/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <IconComponent className="h-8 w-8" />
                </div>
                
                <h3 className="text-xl font-semibold mb-4">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}