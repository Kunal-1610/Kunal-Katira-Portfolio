import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Secure REST API – User Authentication System",
    description: "Built with Spring Boot, Spring Security, JWT, OAuth2. Features stateless authentication, role-based access control, and Google social login integration.",
    technologies: ["Spring Boot", "Spring Security", "JWT", "OAuth2", "MySQL"],
    githubUrl: "https://github.com/Kunal-1610",
    liveUrl: "#"
  },
  {
    title: "Somras – Online Alcohol Ordering App",
    description: "Android application with MySQL backend, Volley API integration, and secure authentication system for seamless alcohol ordering experience.",
    technologies: ["Android", "MySQL", "Volley API", "Java"],
    githubUrl: "https://github.com/Kunal-1610",
    liveUrl: "#"
  },
  {
    title: "Dream Home – Online Real Estate Marketplace",
    description: "J2EE web application using JSP/Servlets with MySQL database. Features property search filters, user registration/login, and property management.",
    technologies: ["J2EE", "JSP/Servlets", "MySQL", "Bootstrap"],
    githubUrl: "https://github.com/Kunal-1610",
    liveUrl: "#"
  }
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 bg-accent/20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A showcase of my work in backend development, security implementation, and full-stack solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={project.title}
              className="group bg-card rounded-xl shadow-soft border overflow-hidden hover:shadow-hover transition-all duration-300 hover:-translate-y-2"
            >
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span 
                      key={tech}
                      className="bg-accent px-2 py-1 rounded text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a 
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Github className="h-4 w-4" />
                    Code
                  </a>
                  <a 
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a 
            href="https://github.com/Kunal-1610"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            <Github className="h-4 w-4" />
            View All Projects
          </a>
        </div>
      </div>
    </section>
  );
}