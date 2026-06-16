import { GraduationCap, Award, BookOpen, Calendar } from "lucide-react";

const Education = () => {
  const education = [
    {
      degree: "Bachelor of Technology (BTech)",
      institution: "THE UNIVERSITY OF DANANG",
      location: "Da Nang, Vietnam",
      description: "Comprehensive study of technology and engineering principles with hands-on projects and practical applications",
      highlights: [
        "Strong foundation in technology and engineering principles",
        "Completed multiple technical projects during studies",
        "Active participation in academic and technical activities"
      ]
    }
  ];

  const certifications = [
    {
      title: "AWS Certified Solutions Architect",
      issuer: "Amazon Web Services",
      date: "2023",
      icon: Award
    },
    {
      title: "Advanced React & Next.js",
      issuer: "Udemy",
      date: "2024",
      icon: BookOpen
    },
    {
      title: "Python for Data Science & AI",
      issuer: "Coursera",
      date: "2023",
      icon: Award
    },
    {
      title: "AI-Powered Development Tools",
      issuer: "Self-taught",
      date: "2024",
      icon: BookOpen
    }
  ];

  return (
    <section id="education" className="py-32 relative">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto space-y-16">
          {/* Header */}
          <div className="text-center space-y-6 animate-fade-in">
            <div className="inline-block">
              <div className="text-sm uppercase tracking-widest text-accent font-semibold mb-4">Qualifications</div>
              <h2 className="text-5xl md:text-7xl font-black font-display">
                Education & <span className="gradient-text">Certifications</span>
              </h2>
            </div>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-light leading-relaxed">
              Continuous learning and professional development in modern technologies
            </p>
          </div>

          {/* Education Section */}
          <div className="space-y-8">
            <h3 className="text-3xl font-bold font-display flex items-center gap-3">
              <GraduationCap className="w-8 h-8 text-primary" />
              Education
            </h3>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <div 
                  key={index}
                  className="glass-card p-8 md:p-10 group hover:glow-mixed transition-all duration-500 hover:scale-[1.01] animate-slide-up relative overflow-hidden"
                >
                  {/* Gradient accent bar */}
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-accent to-[hsl(320_80%_55%)] opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="space-y-4">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                      <div className="space-y-2 flex-1">
                        <h4 className="text-2xl md:text-3xl font-bold font-display gradient-text">
                          {edu.degree}
                        </h4>
                        <div className="text-xl font-semibold text-foreground/80">
                          {edu.institution}
                        </div>
                        <p className="text-muted-foreground">
                          {edu.description}
                        </p>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {edu.location}
                      </div>
                    </div>

                    {/* Highlights */}
                    <div className="space-y-2 pt-4 border-t border-white/10">
                      {edu.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-start gap-3 text-muted-foreground">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Grid */}
          <div className="space-y-8">
            <h3 className="text-3xl font-bold font-display flex items-center gap-3">
              <Award className="w-8 h-8 text-accent" />
              Certifications & Training
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                <div 
                  key={index}
                  className="glass-card p-6 group hover:glow-primary transition-all duration-300 hover:scale-[1.02] animate-scale-in relative overflow-hidden"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Icon background */}
                  <div className="absolute top-0 right-0 opacity-5 group-hover:opacity-10 transition-opacity">
                    <cert.icon className="w-32 h-32 text-primary" />
                  </div>
                  
                  <div className="relative space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <cert.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <h4 className="font-bold text-lg group-hover:text-primary transition-colors">
                          {cert.title}
                        </h4>
                        <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-accent font-medium">
                      <Calendar className="w-4 h-4" />
                      {cert.date}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
