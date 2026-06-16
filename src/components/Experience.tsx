import { Briefcase, Calendar, MapPin, ChevronRight } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      title: "Senior Full Stack Developer",
      company: "Remote Work",
      location: "Remote",
      period: "August 2020 - Present",
      duration: "4+ years",
      description: "Leading development of modern web and mobile applications with AI integration, automation workflows, and scalable cloud infrastructure.",
      achievements: [
        "Architected and deployed 20+ AI-powered applications using OpenAI, Claude, and custom ML models",
        "Built and shipped cross-platform mobile apps using React Native and Expo with production-grade performance",
        "Built 50+ automation workflows reducing manual operations by 80%",
        "Implemented real-time data processing systems handling millions of requests",
        "Mentored junior developers and established coding standards",
        "Optimized application performance resulting in 60% faster load times"
      ],
      technologies: ["React", "React Native", "Expo", "TypeScript", "Python", "FastAPI", "Node.js", "PostgreSQL", "OpenAI", "AWS"]
    },
    {
      title: "Full Stack Developer",
      company: "Digital Innovations Ltd.",
      location: "Singapore",
      period: "March 2016 - July 2020",
      duration: "4+ years",
      description: "Developed enterprise-level web applications and e-commerce platforms for international clients across various industries.",
      achievements: [
        "Built and maintained 100+ client projects including e-commerce, SaaS, and corporate websites",
        "Integrated payment gateways (Stripe, PayPal) and third-party APIs",
        "Implemented responsive designs and optimized for mobile-first experiences",
        "Collaborated with cross-functional teams to deliver projects on time",
        "Reduced bug reports by 40% through comprehensive testing practices"
      ],
      technologies: ["React", "Next.js", "Vue.js", "PHP", "MySQL", "WordPress", "Shopify", "REST APIs"]
    },
    {
      title: "Web Developer",
      company: "Creative Digital Agency",
      location: "Ho Chi Minh City, Vietnam",
      period: "August 2012 - February 2016",
      duration: "3.5+ years",
      description: "Developed custom websites and web applications for small to medium-sized businesses, focusing on user experience and modern design.",
      achievements: [
        "Created 80+ responsive websites using modern frameworks and CMS platforms",
        "Improved client website performance by implementing optimization techniques",
        "Designed and developed custom WordPress themes and plugins",
        "Provided technical support and maintenance for client projects",
        "Trained clients on content management and website administration"
      ],
      technologies: ["HTML5", "CSS3", "JavaScript", "jQuery", "PHP", "WordPress", "Bootstrap", "MySQL"]
    },
    {
      title: "Manager",
      company: "Cesoft co., Ltd",
      location: "Da Nang, Vietnam",
      period: "January 2009 - July 2012",
      duration: "3+ years",
      description: "Led and managed development teams, contributing to 300+ projects across diverse industries and technologies.",
      achievements: [
        "Managed multiple development teams and project portfolios",
        "Contributed to 300+ successful projects across various domains",
        "Oversaw project planning, execution, and delivery",
        "Collaborated with stakeholders to define requirements and ensure quality deliverables",
        "Established development processes and best practices"
      ],
      technologies: ["Project Management", "Team Leadership", "Software Development", "Quality Assurance"]
    }
  ];

  return (
    <section id="experience" className="py-32 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-16">
          {/* Header */}
          <div className="text-center space-y-6 animate-fade-in">
            <div className="inline-block">
              <div className="text-sm uppercase tracking-widest text-accent font-semibold mb-4">Career Journey</div>
              <h2 className="text-5xl md:text-7xl font-black font-display">
                <span className="text-foreground">Professional </span>
                <span className="gradient-text">Experience</span>
              </h2>
            </div>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-light">
              A decade of delivering excellence across diverse projects and technologies
            </p>
          </div>

          {/* Experience Cards */}
          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <div 
                key={index}
                className="glass-card p-8 md:p-10 group hover:glow-mixed transition-all duration-500 hover:scale-[1.01] animate-slide-up relative overflow-hidden"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Gradient accent bar */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-accent to-[hsl(320_80%_55%)] opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="space-y-6">
                  {/* Header Row */}
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="space-y-2 flex-1">
                      <h3 className="text-2xl md:text-3xl font-bold font-display gradient-text group-hover:scale-105 transition-transform inline-block">
                        {exp.title}
                      </h3>
                      <div className="text-xl font-semibold text-foreground/80">
                        {exp.company}
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                    
                    {/* Info badges */}
                    <div className="flex flex-col gap-2 md:items-end">
                      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/30">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span className="text-sm font-bold text-primary font-display">{exp.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Briefcase className="w-4 h-4" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Achievements */}
                  <div className="space-y-3 pl-4 border-l-2 border-primary/20">
                    {exp.achievements.map((achievement, i) => (
                      <div key={i} className="flex items-start gap-3 group/item">
                        <ChevronRight className="w-5 h-5 text-accent mt-0.5 group-hover/item:translate-x-1 transition-transform" />
                        <span className="text-foreground/80 leading-relaxed">{achievement}</span>
                      </div>
                    ))}
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {exp.technologies.map((tech, i) => (
                      <span 
                        key={i}
                        className="px-4 py-2 text-sm font-medium bg-background/60 backdrop-blur-sm text-foreground/90 rounded-full border border-white/10 hover:border-primary/50 hover:bg-primary/10 hover:text-primary transition-all duration-300 cursor-default hover:scale-105"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
