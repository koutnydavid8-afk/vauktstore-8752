import { Link } from "wouter";

const courses = [
  {
    title: "Full-Stack Web Development",
    description: "Master React, Node.js, and modern deployment. Build production-ready apps from scratch.",
    price: "$497",
    duration: "12 weeks",
    level: "Intermediate",
    color: "bg-amber-500"
  },
  {
    title: "UI/UX Design Fundamentals",
    description: "Learn design principles, Figma mastery, and create interfaces users love.",
    price: "$297",
    duration: "8 weeks",
    level: "Beginner",
    color: "bg-emerald-500"
  },
  {
    title: "E-Commerce Mastery",
    description: "Build and scale online stores. From Shopify to custom solutions that convert.",
    price: "$397",
    duration: "10 weeks",
    level: "All Levels",
    color: "bg-rose-500"
  },
  {
    title: "Advanced JavaScript",
    description: "Deep dive into closures, async patterns, and performance optimization techniques.",
    price: "$347",
    duration: "6 weeks",
    level: "Advanced",
    color: "bg-violet-500"
  }
];

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Frontend Developer at Stripe",
    quote: "The mentoring sessions transformed my career. Within 3 months of completing the course, I landed my dream job.",
    avatar: "SC"
  },
  {
    name: "Marcus Johnson",
    role: "Freelance Designer",
    quote: "The custom website development showcase taught me how to present my work. My client base doubled.",
    avatar: "MJ"
  },
  {
    name: "Elena Rodriguez",
    role: "Startup Founder",
    quote: "Hands-down the best investment in my skills. The 1-on-1 coaching helped me launch my SaaS in record time.",
    avatar: "ER"
  }
];

const portfolioItems = [
  { name: "Velocity Finance", type: "Fintech Dashboard", tech: "React • Node • PostgreSQL" },
  { name: "Bloom & Wild", type: "E-Commerce Platform", tech: "Next.js • Shopify • Stripe" },
  { name: "Atlas Health", type: "Healthcare Portal", tech: "Vue • Django • AWS" }
];

function Index() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-[system-ui]">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#1a1a2e] to-[#0a0a0a]" />
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-amber-500/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-emerald-500/20 rounded-full blur-[120px]" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 w-full">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 animate-fade-in">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-sm text-gray-400">Now accepting new students</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95] mb-8">
              <span className="block">Learn.</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500">Build.</span>
              <span className="block">Launch.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mb-12 leading-relaxed">
              Premium courses, personalized mentoring, and custom web development. 
              Transform your skills into a thriving career.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link href="/courses">
                <button className="group px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-gray-100 transition-all duration-300 flex items-center gap-2">
                  Explore Courses
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </Link>
              <Link href="/mentoring">
                <button className="px-8 py-4 border border-white/20 rounded-full hover:bg-white/5 transition-all duration-300">
                  Book Mentoring
                </button>
              </Link>
            </div>
          </div>
          
          {/* Stats */}
          <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "2,500+", label: "Students Taught" },
              { value: "98%", label: "Success Rate" },
              { value: "150+", label: "Projects Built" },
              { value: "4.9★", label: "Average Rating" }
            ].map((stat, i) => (
              <div key={i} className="text-center md:text-left">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-gray-500 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
            <div>
              <span className="text-amber-500 font-medium tracking-wide uppercase text-sm">Courses</span>
              <h2 className="text-4xl md:text-5xl font-bold mt-2">Featured Programs</h2>
            </div>
            <Link href="/courses">
              <span className="text-gray-400 hover:text-white transition-colors mt-4 md:mt-0 inline-flex items-center gap-2">
                View all courses
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {courses.map((course, i) => (
              <div key={i} className="group bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300">
                <div className={`w-12 h-12 ${course.color} rounded-xl mb-6 flex items-center justify-center`}>
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">{course.level} • {course.duration}</span>
                <h3 className="text-xl font-semibold mt-2 mb-3 group-hover:text-amber-400 transition-colors">{course.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">{course.description}</p>
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <span className="text-2xl font-bold">{course.price}</span>
                  <button className="text-sm text-amber-500 hover:text-amber-400 transition-colors">Enroll →</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mentoring Section */}
      <section className="py-32 relative bg-gradient-to-b from-transparent via-amber-500/5 to-transparent">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-emerald-500 font-medium tracking-wide uppercase text-sm">Mentoring</span>
              <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-6">1-on-1 Coaching That Accelerates Growth</h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Get personalized guidance from industry experts. Whether you're stuck on a problem, 
                planning your career, or building a product—we'll help you get there faster.
              </p>
              
              <ul className="space-y-4 mb-10">
                {[
                  "Weekly video calls tailored to your goals",
                  "Code reviews and portfolio feedback",
                  "Career strategy and interview prep",
                  "Direct Slack access for async support"
                ].map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-emerald-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-gray-300">{benefit}</span>
                  </li>
                ))}
              </ul>
              
              <Link href="/mentoring">
                <button className="px-8 py-4 bg-emerald-500 text-black font-semibold rounded-full hover:bg-emerald-400 transition-all duration-300">
                  Book a Discovery Call
                </button>
              </Link>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-amber-500/20 rounded-3xl blur-3xl" />
              <div className="relative bg-white/5 border border-white/10 rounded-3xl p-8">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Sessions Completed", value: "3,200+" },
                    { label: "Student Satisfaction", value: "99%" },
                    { label: "Avg. Salary Increase", value: "45%" },
                    { label: "Career Transitions", value: "500+" }
                  ].map((stat, i) => (
                    <div key={i} className="bg-white/5 rounded-2xl p-6 text-center">
                      <div className="text-2xl md:text-3xl font-bold text-white mb-1">{stat.value}</div>
                      <div className="text-gray-500 text-xs">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Website Development Section */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-rose-500 font-medium tracking-wide uppercase text-sm">Custom Development</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">Websites That Convert</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              From startup MVPs to enterprise platforms. We build performant, 
              beautiful websites that drive real business results.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {portfolioItems.map((item, i) => (
              <div key={i} className="group relative bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-all duration-300">
                <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <span className="text-4xl font-bold text-white/10">{item.name.charAt(0)}</span>
                </div>
                <div className="p-6">
                  <span className="text-xs text-gray-500 uppercase tracking-wider">{item.type}</span>
                  <h3 className="text-xl font-semibold mt-1 mb-2 group-hover:text-rose-400 transition-colors">{item.name}</h3>
                  <p className="text-gray-400 text-sm">{item.tech}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <Link href="/portfolio">
              <button className="px-8 py-4 border border-white/20 rounded-full hover:bg-white/5 transition-all duration-300">
                View Full Portfolio
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 relative bg-gradient-to-b from-transparent via-violet-500/5 to-transparent">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-violet-500 font-medium tracking-wide uppercase text-sm">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2">What Students Say</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300">
                <svg className="w-10 h-10 text-violet-500/50 mb-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-gray-300 leading-relaxed mb-8">"{testimonial.quote}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-purple-600 rounded-full flex items-center justify-center font-semibold text-sm">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-gray-500 text-sm">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Ready to Transform Your Skills?</h2>
          <p className="text-gray-400 text-xl mb-12 max-w-2xl mx-auto">
            Join thousands of students who've accelerated their careers with our courses, 
            mentoring, and development services.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/courses">
              <button className="px-10 py-5 bg-gradient-to-r from-amber-500 to-orange-600 text-black font-semibold rounded-full hover:opacity-90 transition-all duration-300 text-lg">
                Get Started Today
              </button>
            </Link>
            <Link href="/contact">
              <button className="px-10 py-5 border border-white/20 rounded-full hover:bg-white/5 transition-all duration-300 text-lg">
                Contact Us
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Animation styles */}
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
}

export default Index;
