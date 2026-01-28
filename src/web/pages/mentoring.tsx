import { Link } from "wouter";

const packages = [
  {
    name: "Bronze",
    price: 199,
    period: "month",
    description: "Perfect for getting started with guided support",
    features: [
      "2 hours of 1-on-1 calls monthly",
      "48-hour email response time",
      "Code review (up to 2 PRs/month)",
      "Career roadmap planning",
      "Access to private Discord"
    ],
    color: "from-amber-700 to-amber-900",
    accent: "amber",
    popular: false
  },
  {
    name: "Silver",
    price: 399,
    period: "month",
    description: "Most popular for serious skill development",
    features: [
      "4 hours of 1-on-1 calls monthly",
      "24-hour email response time",
      "Unlimited code reviews",
      "Portfolio development guidance",
      "Interview preparation",
      "Direct Slack access",
      "Priority scheduling"
    ],
    color: "from-gray-400 to-gray-600",
    accent: "gray",
    popular: true
  },
  {
    name: "Gold",
    price: 799,
    period: "month",
    description: "For accelerated growth and career transformation",
    features: [
      "8 hours of 1-on-1 calls monthly",
      "Same-day response time",
      "Unlimited code reviews",
      "Full portfolio build-out",
      "Mock interviews & negotiation coaching",
      "Direct phone/Slack access",
      "Priority scheduling",
      "Job referrals to partner companies"
    ],
    color: "from-amber-400 to-yellow-600",
    accent: "yellow",
    popular: false
  }
];

function Mentoring() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Hero */}
      <section className="pt-32 pb-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/10 via-transparent to-transparent" />
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px]" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <span className="text-emerald-500 font-medium tracking-wide uppercase text-sm">Mentoring</span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mt-2 mb-6">
              Personal Guidance, <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-500">Real Results</span>
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              Skip the years of trial and error. Get personalized mentorship from someone who's been where you want to go. Accelerate your career with expert guidance.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-16 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: "🎯", title: "Personalized Path", desc: "Custom roadmap based on your goals" },
              { icon: "⚡", title: "Fast Feedback", desc: "Quick answers when you're stuck" },
              { icon: "🔗", title: "Industry Connections", desc: "Access to my professional network" },
              { icon: "📈", title: "Accountability", desc: "Stay on track with regular check-ins" }
            ].map((benefit, i) => (
              <div key={i} className="text-center md:text-left">
                <div className="text-3xl mb-3">{benefit.icon}</div>
                <h3 className="font-semibold text-lg mb-1">{benefit.title}</h3>
                <p className="text-gray-500 text-sm">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Packages */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Choose Your Package</h2>
            <p className="text-gray-400 text-lg">Flexible options to match your commitment level</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {packages.map((pkg, i) => (
              <div
                key={i}
                className={`relative bg-white/5 border rounded-2xl p-8 ${
                  pkg.popular ? "border-emerald-500 scale-105" : "border-white/10"
                } hover:bg-white/10 transition-all duration-300`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1 bg-emerald-500 text-black text-sm font-semibold rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className={`w-16 h-16 bg-gradient-to-br ${pkg.color} rounded-2xl mb-6 flex items-center justify-center`}>
                  <span className="text-2xl font-bold text-white">{pkg.name.charAt(0)}</span>
                </div>

                <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                <p className="text-gray-500 text-sm mb-6">{pkg.description}</p>

                <div className="mb-8">
                  <span className="text-5xl font-bold">${pkg.price}</span>
                  <span className="text-gray-500">/{pkg.period}</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-4 rounded-full font-semibold transition-all duration-300 ${
                  pkg.popular
                    ? "bg-emerald-500 text-black hover:bg-emerald-400"
                    : "bg-white/10 hover:bg-white/20"
                }`}>
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mentor Bio */}
      <section className="py-24 bg-gradient-to-b from-transparent via-emerald-500/5 to-transparent">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <span className="text-emerald-500 font-medium tracking-wide uppercase text-sm">Your Mentor</span>
              <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-6">Alex Martinez</h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                With over 12 years in the tech industry, I've worn many hats—senior developer at Google, 
                tech lead at a YC-backed startup, and now founder of my own successful agency.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                I've helped 500+ students transition into tech, land their dream jobs, and build 
                products that generate real revenue. My approach is practical, direct, and focused 
                on getting you results—not just theory.
              </p>
              
              <div className="grid grid-cols-3 gap-6 mb-8">
                {[
                  { value: "12+", label: "Years Experience" },
                  { value: "500+", label: "Students Mentored" },
                  { value: "$2M+", label: "Student Earnings Unlocked" }
                ].map((stat, i) => (
                  <div key={i}>
                    <div className="text-2xl font-bold text-emerald-400">{stat.value}</div>
                    <div className="text-gray-500 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-4">
                <img src="https://unavatar.io/github/google" alt="" className="w-8 h-8 rounded-full grayscale opacity-50" />
                <img src="https://unavatar.io/github/ycombinator" alt="" className="w-8 h-8 rounded-full grayscale opacity-50" />
                <img src="https://unavatar.io/github/stripe" alt="" className="w-8 h-8 rounded-full grayscale opacity-50" />
                <span className="text-gray-500 text-sm">Previously at</span>
              </div>
            </div>

            <div className="order-1 lg:order-2 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/30 to-teal-500/30 rounded-3xl blur-3xl" />
              <div className="relative bg-gradient-to-br from-emerald-900/50 to-teal-900/50 border border-white/10 rounded-3xl aspect-square flex items-center justify-center">
                <div className="text-9xl font-bold text-white/10">AM</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Accelerate Your Growth?</h2>
          <p className="text-gray-400 text-xl mb-8">
            Book a free 20-minute discovery call. Let's discuss your goals and see if we're a good fit.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-10 py-5 bg-emerald-500 text-black font-semibold rounded-full hover:bg-emerald-400 transition-all duration-300 text-lg">
              Book Discovery Call
            </button>
            <Link href="/contact">
              <button className="px-10 py-5 border border-white/20 rounded-full hover:bg-white/5 transition-all duration-300 text-lg">
                Ask a Question
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Mentoring;
