import { useState } from "react";

interface Project {
  id: number;
  name: string;
  type: string;
  description: string;
  technologies: string[];
  color: string;
  year: string;
}

const projects: Project[] = [
  {
    id: 1,
    name: "Velocity Finance",
    type: "Fintech Dashboard",
    description: "Real-time trading platform with advanced charting, portfolio management, and AI-powered insights.",
    technologies: ["React", "Node.js", "PostgreSQL", "WebSocket", "D3.js"],
    color: "from-blue-500 to-cyan-600",
    year: "2024"
  },
  {
    id: 2,
    name: "Bloom & Wild",
    type: "E-Commerce Platform",
    description: "Luxury flower delivery service with subscription management and same-day delivery tracking.",
    technologies: ["Next.js", "Shopify", "Stripe", "Tailwind CSS"],
    color: "from-rose-500 to-pink-600",
    year: "2024"
  },
  {
    id: 3,
    name: "Atlas Health",
    type: "Healthcare Portal",
    description: "HIPAA-compliant patient portal with appointment scheduling, telemedicine, and health records.",
    technologies: ["Vue.js", "Django", "AWS", "PostgreSQL"],
    color: "from-emerald-500 to-teal-600",
    year: "2023"
  },
  {
    id: 4,
    name: "Nomad Co-working",
    type: "Booking Platform",
    description: "Global co-working space discovery and booking platform with real-time availability and reviews.",
    technologies: ["React", "Firebase", "Google Maps API", "Stripe"],
    color: "from-amber-500 to-orange-600",
    year: "2023"
  },
  {
    id: 5,
    name: "Pulse Analytics",
    type: "SaaS Dashboard",
    description: "Marketing analytics platform aggregating data from multiple sources with custom reporting.",
    technologies: ["React", "Python", "Clickhouse", "Redis"],
    color: "from-violet-500 to-purple-600",
    year: "2023"
  },
  {
    id: 6,
    name: "Urban Eats",
    type: "Food Delivery App",
    description: "Restaurant discovery and food delivery platform with real-time order tracking.",
    technologies: ["React Native", "Node.js", "MongoDB", "Socket.io"],
    color: "from-red-500 to-orange-600",
    year: "2024"
  },
  {
    id: 7,
    name: "Craftsman Tools",
    type: "E-Commerce Store",
    description: "Premium tools retailer with 3D product visualization and custom configuration.",
    technologies: ["Next.js", "Three.js", "Shopify", "Algolia"],
    color: "from-gray-600 to-gray-800",
    year: "2024"
  },
  {
    id: 8,
    name: "Mindful Journey",
    type: "Wellness App",
    description: "Meditation and mindfulness app with personalized programs and progress tracking.",
    technologies: ["React Native", "Firebase", "RevenueCat"],
    color: "from-indigo-500 to-blue-600",
    year: "2023"
  }
];

function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Hero */}
      <section className="pt-32 pb-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-rose-500/10 via-transparent to-transparent" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-rose-500/10 rounded-full blur-[120px]" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <span className="text-rose-500 font-medium tracking-wide uppercase text-sm">Portfolio</span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mt-2 mb-6">
              Work That <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-pink-500">Speaks</span>
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              Custom websites and applications built for startups and enterprises. Every project is crafted to deliver measurable business results.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "150+", label: "Projects Delivered" },
              { value: "98%", label: "Client Satisfaction" },
              { value: "40+", label: "Industries Served" },
              { value: "$50M+", label: "Revenue Generated for Clients" }
            ].map((stat, i) => (
              <div key={i} className="text-center md:text-left">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-gray-500 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group relative bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:border-white/20 transition-all duration-500 cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                {/* Project Preview */}
                <div className={`aspect-[16/10] bg-gradient-to-br ${project.color} relative overflow-hidden`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-[10rem] font-black text-white/10 select-none">
                      {project.name.charAt(0)}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                  
                  {/* Year badge */}
                  <div className="absolute top-6 right-6">
                    <span className="px-3 py-1 bg-black/30 backdrop-blur-sm rounded-full text-sm">
                      {project.year}
                    </span>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-8">
                  <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {project.type}
                  </span>
                  <h3 className="text-2xl font-bold mt-2 mb-3 group-hover:text-rose-400 transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-gray-400 leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-white/5 rounded-full text-xs text-gray-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-rose-500/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-[#141414] border border-white/10 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`aspect-video bg-gradient-to-br ${selectedProject.color} relative`}>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-[8rem] font-black text-white/10">
                  {selectedProject.name.charAt(0)}
                </span>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="p-8">
              <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                {selectedProject.type} • {selectedProject.year}
              </span>
              <h3 className="text-3xl font-bold mt-2 mb-4">{selectedProject.name}</h3>
              <p className="text-gray-400 leading-relaxed mb-6">{selectedProject.description}</p>
              
              <h4 className="font-semibold mb-3">Technologies Used</h4>
              <div className="flex flex-wrap gap-2 mb-8">
                {selectedProject.technologies.map((tech, i) => (
                  <span key={i} className="px-4 py-2 bg-white/5 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>

              <button className="w-full py-4 bg-white text-black font-semibold rounded-full hover:bg-gray-100 transition-colors">
                View Live Site
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Services */}
      <section className="py-24 bg-gradient-to-b from-transparent via-rose-500/5 to-transparent">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">What We Build</h2>
            <p className="text-gray-400 text-lg">End-to-end development for modern businesses</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🛒",
                title: "E-Commerce",
                desc: "High-converting online stores with seamless checkout experiences"
              },
              {
                icon: "📊",
                title: "SaaS Platforms",
                desc: "Scalable web applications with robust backend infrastructure"
              },
              {
                icon: "📱",
                title: "Mobile Apps",
                desc: "Cross-platform apps that feel native on iOS and Android"
              },
              {
                icon: "🎨",
                title: "Marketing Sites",
                desc: "Fast, beautiful websites that rank and convert"
              },
              {
                icon: "🔗",
                title: "API Development",
                desc: "Robust APIs and integrations that power your business"
              },
              {
                icon: "🚀",
                title: "MVP Development",
                desc: "Launch your product fast without compromising quality"
              }
            ].map((service, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-gray-400">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Let's Build Something Great</h2>
          <p className="text-gray-400 text-xl mb-8">
            Have a project in mind? Let's discuss how we can bring your vision to life.
          </p>
          <a href="/contact">
            <button className="px-10 py-5 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-semibold rounded-full hover:opacity-90 transition-all duration-300 text-lg">
              Start a Project
            </button>
          </a>
        </div>
      </section>
    </div>
  );
}

export default Portfolio;
