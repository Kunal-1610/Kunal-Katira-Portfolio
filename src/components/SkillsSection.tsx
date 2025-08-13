import { 
  Code, 
  Shield, 
  Database, 
  Settings, 
  Globe,
  Coffee
} from "lucide-react";

const skillCategories = [
  {
    title: "Languages",
    icon: Coffee,
    skills: ["Java", "Python", "JavaScript", "C/C++"]
  },
  {
    title: "Frameworks/Libraries", 
    icon: Code,
    skills: ["Spring Boot", "Spring Data JPA", "Django", "Pandas", "NumPy"]
  },
  {
    title: "Security",
    icon: Shield,
    skills: ["Spring Security", "JWT", "OAuth2", "BCrypt"]
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["MySQL", "PostgreSQL", "MongoDB"]
  },
  {
    title: "Tools & Technologies",
    icon: Settings,
    skills: ["Git", "GitHub", "Postman", "Docker", "Maven", "REST APIs"]
  },
  {
    title: "Web Technologies",
    icon: Globe,
    skills: ["HTML", "CSS", "Bootstrap", "JSP", "JavaScript"]
  }
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 bg-accent/20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Skills & Technologies</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit for building secure, scalable, and modern applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <div 
                key={category.title}
                className="bg-card p-6 rounded-xl shadow-soft border hover:shadow-hover transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold">{category.title}</h3>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span 
                      key={skill}
                      className="bg-accent px-3 py-1 rounded-full text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}