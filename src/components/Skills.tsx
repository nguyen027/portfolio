import { Code2, Brain, Database, Cloud, Sparkles, Zap, Smartphone, Shield, Wrench } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "AI Development Tools",
      icon: Brain,
      gradient: "from-primary via-[hsl(280_80%_60%)] to-accent",
      skills: [
        { name: "Lovable", level: 100 },
        { name: "Cursor", level: 100 },
        { name: "Replit", level: 95 },
        { name: "Augment", level: 90 },
        { name: "GitHub Copilot", level: 95 }
      ]
    },
    {
      title: "Frontend Technologies",
      icon: Code2,
      gradient: "from-accent via-[hsl(200_90%_60%)] to-primary",
      skills: [
        { name: "React", level: 95 },
        { name: "Next.js", level: 95 },
        { name: "TypeScript", level: 92 },
        { name: "Tailwind CSS", level: 98 },
        { name: "JavaScript", level: 95 }
      ]
    },
    {
      title: "Mobile Development",
      icon: Smartphone,
      gradient: "from-[hsl(210_90%_60%)] via-primary to-accent",
      skills: [
        { name: "React Native", level: 92 },
        { name: "Expo", level: 95 },
        { name: "Cross-Platform Apps", level: 90 },
        { name: "Native Integrations", level: 85 },
        { name: "App Store Deployment", level: 88 }
      ]
    },
    {
      title: "Backend & APIs",
      icon: Zap,
      gradient: "from-[hsl(320_80%_55%)] via-primary to-accent",
      skills: [
        { name: "Node.js", level: 92 },
        { name: "Nest.js", level: 90 },
        { name: "Express", level: 88 },
        { name: "Python", level: 90 },
        { name: "Django", level: 85 }
      ]
    },
    {
      title: "AI & Automation",
      icon: Sparkles,
      gradient: "from-primary via-accent to-[hsl(320_80%_55%)]",
      skills: [
        { name: "OpenAI API", level: 95 },
        { name: "Resend", level: 90 },
        { name: "Convex", level: 88 },
        { name: "Langchain", level: 82 },
        { name: "AI Chatbots", level: 95 }
      ]
    },
    {
      title: "Database & Storage",
      icon: Database,
      gradient: "from-accent via-primary to-[hsl(280_80%_60%)]",
      skills: [
        { name: "Supabase", level: 95 },
        { name: "PostgreSQL", level: 90 },
        { name: "MongoDB", level: 88 },
        { name: "Redis", level: 85 },
        { name: "Firebase", level: 88 }
      ]
    },
    {
      title: "Cloud & Deployment",
      icon: Cloud,
      gradient: "from-[hsl(280_80%_60%)] via-[hsl(320_80%_55%)] to-primary",
      skills: [
        { name: "Vercel", level: 98 },
        { name: "AWS", level: 85 },
        { name: "Docker", level: 80 },
        { name: "CI/CD", level: 88 },
        { name: "Git", level: 95 }
      ]
    },
    {
      title: "Testing & QA",
      icon: Shield,
      gradient: "from-[hsl(160_85%_50%)] via-accent to-primary",
      skills: [
        { name: "Jest", level: 90 },
        { name: "Playwright", level: 88 },
        { name: "Cypress", level: 85 },
        { name: "QA Automation", level: 90 },
        { name: "Performance Testing", level: 86 }
      ]
    },
    {
      title: "Architecture & Delivery",
      icon: Wrench,
      gradient: "from-primary via-[hsl(320_80%_55%)] to-[hsl(35_95%_60%)]",
      skills: [
        { name: "System Design", level: 92 },
        { name: "Scalable Architecture", level: 90 },
        { name: "API Design", level: 92 },
        { name: "Technical Leadership", level: 90 },
        { name: "Agile Delivery", level: 92 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-32 relative">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-7xl mx-auto space-y-16">
          {/* Header */}
          <div className="text-center space-y-6 animate-fade-in">
            <div className="inline-block">
              <div className="text-sm uppercase tracking-widest text-accent font-semibold mb-4">Technical Arsenal</div>
              <h2 className="text-5xl md:text-7xl font-black font-display">
                Skills & <span className="gradient-text">Technologies</span>
              </h2>
            </div>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-light leading-relaxed">
              Mastering cutting-edge tools and frameworks to build intelligent, scalable solutions
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <div 
                key={categoryIndex}
                className="glass-card p-8 group hover:glow-mixed transition-all duration-500 hover:scale-[1.02] animate-slide-up relative overflow-hidden"
                style={{ animationDelay: `${categoryIndex * 0.1}s` }}
              >
                {/* Gradient accent */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${category.gradient}`} />
                
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${category.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <category.icon className="w-6 h-6 text-white" strokeWidth={2.5} />
                  </div>
                  <h3 className="text-xl font-bold font-display">{category.title}</h3>
                </div>

                {/* Skills List */}
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-foreground/90">{skill.name}</span>
                        <span className="text-xs text-muted-foreground font-semibold">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-background/50 rounded-full overflow-hidden">
                        <div 
                          className={`h-full bg-gradient-to-r ${category.gradient} rounded-full transition-all duration-1000 ease-out`}
                          style={{ 
                            width: `${skill.level}%`,
                            animationDelay: `${(categoryIndex * 0.1) + (skillIndex * 0.05)}s`
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Stats Footer */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-white/10 animate-fade-in">
            {[
              { label: "Technologies", value: "30+" },
              { label: "AI Tools", value: "10+" },
              { label: "Frameworks", value: "15+" },
              { label: "Years Coding", value: "5+" }
            ].map((stat, index) => (
              <div key={index} className="text-center space-y-2">
                <div className="text-3xl md:text-4xl font-black gradient-text font-display">{stat.value}</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
