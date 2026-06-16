import { Quote, Star } from "lucide-react";
import jingxinLiang from "@/assets/testimonials/jingxin.jpg";
import mirandaAdams from "@/assets/testimonials/miranda.jpg";
import clareAdams from "@/assets/testimonials/clare.jpg";
import mariaXavier from "@/assets/testimonials/maria.jpg";
import marissaSeamon from "@/assets/testimonials/marissa.jpg";
import kellyBurke from "@/assets/testimonials/kelly-burke.jpg";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Kelly Burke",
      role: "Founder & Principal Recruiter, PhD",
      company: "Harbor",
      image: kellyBurke,
      content: "Nhi is a high-impact engineer with exceptional product instincts. He translated complex recruiting operations into clear, scalable workflows, communicated trade-offs with precision, and delivered production-ready code fast without sacrificing reliability.",
      rating: 5,
      project: "Harbor"
    },
    {
      name: "Sarah Mitchell",
      role: "Founder & CEO",
      company: "Evolvia Academy",
      image: clareAdams,
      content: "Nhi’s strengths are speed, architecture, and execution discipline. He turned an ambitious vision into shippable milestones, built a scalable foundation, and made AI integration choices that directly improved business outcomes.",
      rating: 5,
      project: "Evolvia Academy"
    },
    {
      name: "Marcus Chen",
      role: "VP of Data Analytics",
      company: "Rill Data",
      image: jingxinLiang,
      content: "Nhi excels at high-performance engineering under real constraints. He made excellent backend and frontend design choices, removed critical bottlenecks early, and delivered maintainable code that handled our analytics scale with confidence.",
      rating: 5,
      project: "Rill"
    },
    {
      name: "Rachel Torres",
      role: "Chief Revenue Officer",
      company: "Salesman CRM",
      image: mariaXavier,
      content: "Nhi brought senior-level full-stack leadership to this CRM build. He designed dependable workflows, improved UX with a performance-first approach, and managed complex integrations while keeping delivery velocity high. His stakeholder communication was clear and decisive.",
      rating: 5,
      project: "Salesman CRM"
    },
    {
      name: "David Kim",
      role: "Chief Learning Officer",
      company: "X-Learn",
      image: marissaSeamon,
      content: "Nhi’s engineering quality is outstanding. He built for scale from day one, kept the platform stable through rapid growth, and delivered integrations with minimal defects. He is proactive, detail-focused, and fully accountable for results.",
      rating: 5,
      project: "X-Learn"
    },
    {
      name: "Jennifer Williams",
      role: "Head of AI Innovation",
      company: "AgentGPT",
      image: mirandaAdams,
      content: "Nhi has elite AI engineering instincts. He turns LLM and automation concepts into robust product features, balances innovation with operational reliability, and ships clean implementations that teams can run and extend confidently.",
      rating: 5,
      project: "AgentGPT"
    }
  ];

  return (
    <section id="testimonials" className="py-32 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto space-y-16">
          {/* Header */}
          <div className="text-center space-y-6 animate-fade-in">
            <div className="inline-block">
              <div className="text-sm uppercase tracking-widest text-accent font-semibold mb-4">Client Feedback</div>
              <h2 className="text-5xl md:text-7xl font-black font-display">
                <span className="text-foreground">What Clients </span>
                <span className="gradient-text">Say</span>
              </h2>
            </div>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-light">
              Client perspectives on technical execution, delivery quality, and engineering leadership
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="glass-card p-8 group hover:glow-mixed transition-all duration-500 hover:scale-[1.03] hover:-translate-y-2 animate-slide-up relative overflow-hidden flex flex-col"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Quote icon */}
                <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Quote className="w-16 h-16 text-accent" fill="currentColor" />
                </div>

                <div className="relative z-10 space-y-6 flex-1 flex flex-col">
                  {/* Rating */}
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-accent fill-accent" />
                    ))}
                  </div>

                  {/* Content */}
                  <p className="text-foreground/80 leading-relaxed flex-1">
                    "{testimonial.content}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                    <div className="w-14 h-14 rounded-2xl overflow-hidden bg-gradient-to-br from-primary to-accent p-0.5 group-hover:scale-110 transition-transform">
                      <img 
                        src={testimonial.image} 
                        alt={testimonial.name}
                        className="w-full h-full object-cover rounded-2xl"
                      />
                    </div>
                    <div>
                      <div className="font-bold text-foreground group-hover:gradient-text transition-all">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </div>
                      <div className="text-xs text-accent font-medium">
                        {testimonial.company}
                      </div>
                    </div>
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

export default Testimonials;
