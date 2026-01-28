import { useState } from "react";

interface Course {
  id: number;
  title: string;
  description: string;
  price: number;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  category: "Web Development" | "Design" | "Business" | "Marketing";
  color: string;
  image: string;
}

const allCourses: Course[] = [
  {
    id: 1,
    title: "Full-Stack Web Development",
    description: "Master React, Node.js, databases, and deployment. Build complete web applications from scratch to production.",
    price: 497,
    duration: "12 weeks",
    level: "Intermediate",
    category: "Web Development",
    color: "from-amber-500 to-orange-600",
    image: "FS"
  },
  {
    id: 2,
    title: "UI/UX Design Fundamentals",
    description: "Learn design principles, Figma mastery, user research, and create interfaces that delight users.",
    price: 297,
    duration: "8 weeks",
    level: "Beginner",
    category: "Design",
    color: "from-emerald-500 to-teal-600",
    image: "UX"
  },
  {
    id: 3,
    title: "E-Commerce Mastery",
    description: "Build and scale online stores that convert. From Shopify to custom solutions with payment integration.",
    price: 397,
    duration: "10 weeks",
    level: "Intermediate",
    category: "Business",
    color: "from-rose-500 to-pink-600",
    image: "EC"
  },
  {
    id: 4,
    title: "Advanced JavaScript",
    description: "Deep dive into closures, async patterns, TypeScript, and performance optimization techniques.",
    price: 347,
    duration: "6 weeks",
    level: "Advanced",
    category: "Web Development",
    color: "from-violet-500 to-purple-600",
    image: "JS"
  },
  {
    id: 5,
    title: "Digital Marketing Essentials",
    description: "SEO, content marketing, social media strategies, and analytics. Drive traffic that converts.",
    price: 247,
    duration: "6 weeks",
    level: "Beginner",
    category: "Marketing",
    color: "from-cyan-500 to-blue-600",
    image: "DM"
  },
  {
    id: 6,
    title: "React Native Mobile Development",
    description: "Build cross-platform mobile apps with React Native. One codebase, iOS and Android.",
    price: 447,
    duration: "10 weeks",
    level: "Intermediate",
    category: "Web Development",
    color: "from-indigo-500 to-blue-600",
    image: "RN"
  },
  {
    id: 7,
    title: "Brand Identity Design",
    description: "Create memorable brand identities. Logo design, typography, color theory, and brand guidelines.",
    price: 347,
    duration: "8 weeks",
    level: "Intermediate",
    category: "Design",
    color: "from-fuchsia-500 to-pink-600",
    image: "BD"
  },
  {
    id: 8,
    title: "Startup Business Fundamentals",
    description: "From idea validation to launch. Business models, fundraising, and scaling strategies.",
    price: 397,
    duration: "8 weeks",
    level: "Beginner",
    category: "Business",
    color: "from-lime-500 to-green-600",
    image: "SB"
  },
  {
    id: 9,
    title: "Advanced CSS & Animations",
    description: "Master CSS Grid, Flexbox, custom properties, and create stunning animations that perform.",
    price: 197,
    duration: "4 weeks",
    level: "Advanced",
    category: "Web Development",
    color: "from-orange-500 to-red-600",
    image: "CS"
  },
  {
    id: 10,
    title: "Content Marketing Strategy",
    description: "Create content that attracts, engages, and converts. Blogging, video, and social content.",
    price: 227,
    duration: "5 weeks",
    level: "Beginner",
    category: "Marketing",
    color: "from-teal-500 to-cyan-600",
    image: "CM"
  },
  {
    id: 11,
    title: "Motion Design Fundamentals",
    description: "Learn After Effects, Lottie animations, and create motion that enhances user experience.",
    price: 397,
    duration: "10 weeks",
    level: "Intermediate",
    category: "Design",
    color: "from-yellow-500 to-amber-600",
    image: "MD"
  },
  {
    id: 12,
    title: "Growth Hacking & Analytics",
    description: "Data-driven marketing. A/B testing, conversion optimization, and growth frameworks.",
    price: 347,
    duration: "6 weeks",
    level: "Advanced",
    category: "Marketing",
    color: "from-red-500 to-rose-600",
    image: "GH"
  }
];

const categories = ["All", "Web Development", "Design", "Business", "Marketing"] as const;
const levels = ["All Levels", "Beginner", "Intermediate", "Advanced"] as const;

function Courses() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedLevel, setSelectedLevel] = useState<string>("All Levels");

  const filteredCourses = allCourses.filter((course) => {
    const categoryMatch = selectedCategory === "All" || course.category === selectedCategory;
    const levelMatch = selectedLevel === "All Levels" || course.level === selectedLevel;
    return categoryMatch && levelMatch;
  });

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-500/10 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <span className="text-amber-500 font-medium tracking-wide uppercase text-sm">Courses</span>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mt-2 mb-6">
            Learn. Build. <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">Master.</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl">
            Premium courses designed by industry experts. Practical skills that get you hired or help you build your own projects.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 border-y border-white/10 sticky top-0 bg-[#0a0a0a]/90 backdrop-blur-xl z-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-6 md:items-center md:justify-between">
            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? "bg-white text-black"
                      : "bg-white/5 text-gray-400 hover:bg-white/10"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Levels */}
            <div className="flex flex-wrap gap-2">
              {levels.map((level) => (
                <button
                  key={level}
                  onClick={() => setSelectedLevel(level)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    selectedLevel === level
                      ? "bg-amber-500 text-black"
                      : "bg-white/5 text-gray-400 hover:bg-white/10"
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Course Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-8">
            <span className="text-gray-500">{filteredCourses.length} courses found</span>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <div
                key={course.id}
                className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 hover:border-white/20 transition-all duration-300"
              >
                {/* Image placeholder */}
                <div className={`aspect-video bg-gradient-to-br ${course.color} flex items-center justify-center relative`}>
                  <span className="text-5xl font-black text-white/30">{course.image}</span>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-black/50 backdrop-blur-sm rounded-full text-xs font-medium">
                      {course.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      course.level === "Beginner" ? "bg-emerald-500/20 text-emerald-400" :
                      course.level === "Intermediate" ? "bg-amber-500/20 text-amber-400" :
                      "bg-rose-500/20 text-rose-400"
                    }`}>
                      {course.level}
                    </span>
                    <span className="text-gray-500 text-sm">• {course.duration}</span>
                  </div>

                  <h3 className="text-xl font-semibold mb-3 group-hover:text-amber-400 transition-colors">
                    {course.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    {course.description}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <span className="text-2xl font-bold">${course.price}</span>
                    <button className="px-6 py-2 bg-white text-black font-semibold rounded-full hover:bg-gray-100 transition-all duration-300 text-sm">
                      Enroll Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No courses match your filters.</p>
              <button
                onClick={() => { setSelectedCategory("All"); setSelectedLevel("All Levels"); }}
                className="mt-4 text-amber-500 hover:text-amber-400 transition-colors"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Not sure which course is right for you?</h2>
          <p className="text-gray-400 mb-8">Book a free 15-minute consultation and we'll help you find the perfect fit.</p>
          <button className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-black font-semibold rounded-full hover:opacity-90 transition-all duration-300">
            Book Free Consultation
          </button>
        </div>
      </section>
    </div>
  );
}

export default Courses;
