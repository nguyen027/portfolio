import { ExternalLink, Github } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Harbor",
      description: "All-in-one recruiting workflow platform for agencies, combining candidate and client CRM, job pipelines, outreach automation, scheduling links, and browser-extension-based sourcing. Built to streamline end-to-end recruiting operations in one product.",
      tags: ["Recruiting SaaS", "ATS + CRM", "Browser Extension", "Email Sequences", "Scheduling", "AI Features"],
      githubUrl: "#",
      liveUrl: "https://findharbor.com/",
    },
    {
      title: "Evolvia Academy",
      description: "Revolutionary AI-powered learning platform transforming creative education through intelligent video generation, automated course delivery, and seamless payment integration. Empowering thousands of students with personalized learning experiences.",
      tags: ["React", "Supabase", "Stripe", "Video Streaming"],
      githubUrl: "#",
      liveUrl: "https://evolvia.academy/",
    },
    {
      title: "Rill",
      description: "Next-generation operational BI platform revolutionizing data analytics. Empowers teams to build dynamic, flexible dashboards that accelerate decision-making and eliminate bottlenecks, processing millions of data points in real-time.",
      tags: ["React", "Next.js", "Python", "FastAPI", "PostgreSQL", "Supabase", "Tailwind CSS", "TypeScript"],
      githubUrl: "https://github.com/nguyen027/Rill",
      liveUrl: "https://rilldata.com",
    },
    {
      title: "Salesman CRM",
      description: "Enterprise-grade CRM solution engineered to supercharge sales performance. Streamlines customer relationships, pipeline management, and opportunity tracking with intelligent automation, driving revenue growth and team productivity.",
      tags: ["React", "Next.js", "Python", "Tailwind CSS", "TypeScript", "CMS"],
      githubUrl: "https://github.com/nguyen027/salesmancrm",
      liveUrl: "https://salesman.pro",
    },
    {
      title: "X-Learn",
      description: "Premium e-learning platform delivering cutting-edge educational experiences with advanced course management, interactive content delivery, and seamless payment processing. Built for scale and optimized for learner engagement.",
      tags: ["React", "Next.js", "Tailwind CSS", "TypeScript", "API Integration","Node.js"],
      githubUrl: "https://github.com/nguyen027/x-learn-ghost",
      liveUrl: "https://xdev.asia/",
    },
    {
      title: "AgentGPT",
      description: "Autonomous AI agent platform leveraging advanced language models to execute complex tasks, make intelligent decisions, and automate workflows. Pioneering the future of AI-driven productivity and autonomous problem-solving.",
      tags: [ "Next.js", "Tailwind CSS", "TypeScript", "API","Langchain", "Python"],
      githubUrl: "https://github.com/nguyen027/AgentGPT",
      liveUrl: "https://agentgpt.reworkd.ai/",
    },
  ];

  return (
    <section id="projects" className="py-32 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto space-y-16">
          {/* Header */}
          <div className="text-center space-y-6 animate-fade-in">
            <div className="inline-block">
              <div className="text-sm uppercase tracking-[0.3em] text-accent font-bold mb-4">Portfolio Showcase</div>
              <h2 className="text-5xl md:text-7xl font-black font-display">
                <span className="text-foreground">Featured </span>
                <span className="gradient-text">Work</span>
              </h2>
            </div>
            <p className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto font-light leading-relaxed">
              Delivering excellence across industries with innovative, scalable solutions
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group relative bg-card/30 backdrop-blur-sm border border-white/5 rounded-2xl p-8 hover:border-primary/50 transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1 animate-slide-up overflow-hidden"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Gradient glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-[hsl(320_80%_55%)]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Glow effect */}
                <div className="absolute -inset-1 bg-gradient-to-br from-primary via-accent to-[hsl(320_80%_55%)] opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 -z-10" />

                <div className="relative z-10 space-y-6 flex flex-col h-full">
                  {/* Header with icons */}
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-2xl font-bold font-display text-foreground group-hover:gradient-text transition-all leading-tight">
                      {project.title}
                    </h3>
                    <div className="flex gap-2 flex-shrink-0">
                      {project.githubUrl !== "#" && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center hover:bg-primary hover:border-primary transition-all group/icon"
                        >
                          <Github className="w-5 h-5 text-primary group-hover/icon:text-white transition-colors" />
                        </a>
                      )}
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/30 flex items-center justify-center hover:bg-accent hover:border-accent transition-all group/icon"
                      >
                        <ExternalLink className="w-5 h-5 text-accent group-hover/icon:text-white transition-colors" />
                      </a>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground leading-relaxed flex-1">{project.description}</p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-4 py-2 text-sm font-medium bg-background/60 backdrop-blur-sm text-primary rounded-full border border-primary/30 hover:bg-primary/10 hover:border-primary/50 transition-all duration-300 cursor-default"
                      >
                        {tag}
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

export default Projects;
