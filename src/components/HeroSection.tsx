import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
// Use public path fallback to avoid bundler alias issues in dev
import kunalProfile from "@/assets/kunal-profile-new.jpg";
export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [imgSrc, setImgSrc] = useState<string>(kunalProfile as unknown as string || "/placeholder.svg");
  useEffect(() => {
    setIsVisible(true);
  }, []);
  const scrollToNext = () => {
    const aboutSection = document.getElementById("about");
    aboutSection?.scrollIntoView({
      behavior: "smooth"
    });
  };
  return <section className="min-h-screen hero-gradient flex items-center justify-center relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Left Side - Text Content */}
        <div className={`space-y-8 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="space-y-2">
            <div className="text-sm text-muted-foreground font-medium tracking-wider uppercase">
              Backend Developer
            </div>
            <div className="space-y-4">
              <div className="text-6xl md:text-7xl font-bold">
                Hello
              </div>
              <div className="text-lg text-muted-foreground max-w-md">— I'm Kunal Katira, Fueled by passion, I craft secure and scalable backends that power modern apps.</div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="text-xl font-semibold">Backend Developer | Full Stack Creator | API Security Specialist</div>
            <p className="text-muted-foreground max-w-lg">
              Crafting robust RESTful APIs with Java & Spring Boot, focused on security and scalability.
            </p>
          </div>

          {/* Stats */}
          <div className="flex gap-12 pt-8">
            <div>
              <div className="text-3xl font-bold">+10</div>
              <div className="text-sm text-muted-foreground">Projects Completed</div>
            </div>
            <div>
              <div className="text-3xl font-bold">+5</div>
              <div className="text-sm text-muted-foreground">Technologies Mastered</div>
            </div>
          </div>
        </div>

        {/* Right Side - Profile Image */}
        <div className={`flex justify-center transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="relative">
            <div className="w-80 h-80 md:w-96 md:h-96 rounded-full overflow-hidden shadow-hover">
              <img
                src={imgSrc}
                alt="Kunal Katira - Backend Developer"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                onError={() => setImgSrc("/placeholder.svg")}
                loading="eager"
              />
            </div>
            {/* Decorative ring */}
            <div className="absolute -inset-4 rounded-full border-2 border-border/20"></div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button onClick={scrollToNext} className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
          <span className="text-sm">Scroll down</span>
          <ChevronDown className="h-4 w-4" />
        </div>
      </button>
    </section>;
}