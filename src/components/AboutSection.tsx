import { GraduationCap, Code, Shield } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* About Text */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl font-bold mb-6">About Me</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Backend developer with hands-on experience in Java, Spring Boot, and developing secure, 
                scalable RESTful APIs using Spring Security. Skilled in multiple programming languages 
                and frameworks, with a strong focus on delivering robust, maintainable, and 
                performance-driven solutions.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-accent p-3 rounded-lg">
                  <Code className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Full-Stack Development</h3>
                  <p className="text-muted-foreground">
                    From backend APIs to frontend interfaces, I build complete solutions.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-accent p-3 rounded-lg">
                  <Shield className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Security First</h3>
                  <p className="text-muted-foreground">
                    Implementing JWT, OAuth2, and role-based authentication systems.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold">Education</h3>
            
            <div className="space-y-6">
              <div className="bg-card p-6 rounded-xl shadow-soft border">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">Master of Computer Applications (MCA)</h4>
                    <p className="text-muted-foreground">Dharmsinh Desai University, Nadiad</p>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-sm text-muted-foreground">Expected March 2026</span>
                      <span className="bg-accent px-3 py-1 rounded-full text-sm font-medium">
                        CGPA: 8.0
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-card p-6 rounded-xl shadow-soft border">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">Bachelor of Computer Applications (BCA)</h4>
                    <p className="text-muted-foreground">Dr. V.R. Godhaniya IT College (BKNMU), Porbandar</p>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-sm text-muted-foreground">April 2024</span>
                      <span className="bg-accent px-3 py-1 rounded-full text-sm font-medium">
                        CGPA: 8.86
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}