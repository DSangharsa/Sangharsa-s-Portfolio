import { Link } from 'react-router-dom'

const navLinks = [
  { label: 'Home', href: '/', isActive: false },
  { label: 'Skills', href: '/skills', isActive: true },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
]

const skills = [
  {
    title: 'React',
    category: 'Frontend Framework',
    description:
      'Building dynamic and interactive user interfaces with React. Expertise in hooks, component architecture, state management, and performance optimization.',
    technologies: ['React Hooks', 'Context API', 'React Router', 'Component Lifecycle'],
    level: 'Advanced',
  },
  {
    title: 'JavaScript',
    category: 'Programming Language',
    description:
      'Mastery of modern JavaScript (ES6+) including async programming, DOM manipulation, closures, and functional programming paradigms.',
    technologies: ['ES6+', 'Async/Await', 'Promises', 'DOM API', 'Event Handling'],
    level: 'Advanced',
  },
  {
    title: 'HTML & CSS',
    category: 'Frontend Fundamentals',
    description:
      'Creating semantic, accessible HTML structures and crafting beautiful, responsive layouts with CSS. Expertise in modern CSS features and animations.',
    technologies: ['HTML5', 'CSS3', 'Flexbox', 'Grid', 'Animations', 'Responsive Design'],
    level: 'Expert',
  },
  {
    title: 'Figma',
    category: 'Design Tool',
    description:
      'Designing user interfaces and creating design systems in Figma. Proficient in component libraries, auto-layout, and prototyping.',
    technologies: ['UI Design', 'Auto Layout', 'Components', 'Prototyping', 'Design Systems'],
    level: 'Advanced',
  },
  {
    title: 'Photoshop',
    category: 'Image Editing',
    description:
      'Advanced image manipulation, compositing, and visual effects. Creating textures, blend modes, and artistic enhancements.',
    technologies: ['Image Manipulation', 'Compositing', 'Blend Modes', 'Textures', 'Color Grading'],
    level: 'Advanced',
  },
  {
    title: 'Tailwind CSS',
    category: 'CSS Framework',
    description:
      'Rapid UI development with Tailwind CSS utility classes. Building responsive, maintainable designs with custom configurations.',
    technologies: ['Utility Classes', 'Responsive Design', 'Custom Config', 'Plugins'],
    level: 'Advanced',
  },
]

export default function Skills() {
  return (
    <main className="min-h-screen bg-neutral-900 text-[#f8f8f8] relative overflow-hidden">
      {/* Animated Background Effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Fog Animation */}
        <div className="absolute inset-0 fog-layer"></div>
        <div className="absolute inset-0 fog-layer fog-delay-1"></div>
        <div className="absolute inset-0 fog-layer fog-delay-2"></div>

        {/* Fire Sparks Animation */}
        <div className="absolute inset-0 fire-container">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="fire-spark"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
              }}
            ></div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Navigation */}
        <nav className="relative flex items-center gap-5 py-6 px-[clamp(1.5rem,8vw,5rem)] border-b border-white/10 backdrop-blur-sm bg-neutral-900/50 lg:grid lg:grid-cols-3">
          <Link
            to="/"
            className="font-jaini text-[clamp(1.5rem,2.4vw,2rem)] text-[#952020] tracking-[0.08em] no-underline hover:text-red-active transition-colors lg:justify-self-start"
          >
            SANGHARSA TAMANG
          </Link>
          <ul className="list-none flex gap-[clamp(1rem,4vw,2.5rem)] m-0 p-0 font-jaini text-[clamp(1.1rem,1.4vw,1.5rem)] justify-center flex-wrap lg:justify-self-center">
            {navLinks.map((link) => (
              <li key={link.label}>
                {link.href.startsWith('/') ? (
                  <Link
                    to={link.href}
                    className={`capitalize transition-colors duration-150 ${
                      link.isActive
                        ? 'text-red-active hover:text-red-active'
                        : 'text-[#f8f8f8] hover:text-red-active'
                    }`}
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    href={link.href}
                    className={`capitalize transition-colors duration-150 ${
                      link.isActive
                        ? 'text-red-active hover:text-red-active'
                        : 'text-[#f8f8f8] hover:text-red-active'
                    }`}
                  >
                    {link.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
          <Link
            to="/contact"
            className="font-jaini capitalize border-0 py-[0.65rem] px-7 rounded-[13px] bg-red-primary text-neutral-900 text-xl tracking-[0.05em] shadow-[0_4px_18px_rgba(170,0,0,0.4)] cursor-pointer hover:bg-red-active transition-colors no-underline lg:justify-self-end"
          >
            Contact
          </Link>
        </nav>

        {/* Hero Section */}
        <section className="px-[clamp(1.5rem,8vw,6rem)] py-20 text-center">
          <p className="font-jaini text-red-active tracking-[0.08em] mb-4 uppercase text-lg">
            Expertise
          </p>
          <h1 className="font-playfair-sc text-[clamp(3rem,6vw,5rem)] mb-6 leading-tight">
            My Skills
          </h1>
          <p className="font-playfair text-[clamp(1.2rem,2vw,1.5rem)] text-white/70 max-w-2xl mx-auto">
            A comprehensive toolkit for crafting exceptional digital experiences
          </p>
        </section>

        {/* Skills Grid */}
        <section className="px-[clamp(1.5rem,8vw,6rem)] pb-20">
          <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-1 lg:grid-cols-2">
            {skills.map((skill, index) => (
              <article
                key={skill.title}
                className="bg-[rgba(5,5,5,0.75)] border border-[rgba(252,46,46,0.3)] rounded-3xl p-8 backdrop-blur-[20px] shadow-[0_25px_60px_rgba(0,0,0,0.6)] hover:border-red-active/50 transition-all duration-300 hover:shadow-[0_35px_80px_rgba(170,0,0,0.3)] group"
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <p className="font-jaini text-red-active tracking-[0.1em] uppercase text-sm">
                      {skill.category}
                    </p>
                    <span className="px-3 py-1 bg-red-primary/20 border border-red-primary/30 rounded-lg font-playfair text-xs text-red-active">
                      {skill.level}
                    </span>
                  </div>
                  <h2 className="font-playfair-sc text-[clamp(2rem,3vw,2.5rem)] mb-4">
                    {skill.title}
                  </h2>
                  <p className="font-playfair text-white/80 leading-relaxed text-lg">
                    {skill.description}
                  </p>
                </div>

                <div>
                  <h3 className="font-playfair-sc text-xl mb-3 text-white/90">
                    Technologies & Tools
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skill.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-4 py-2 bg-red-primary/20 border border-red-primary/30 rounded-lg font-playfair text-sm text-red-active"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Back to Home */}
        <section className="px-[clamp(1.5rem,8vw,6rem)] pb-20 text-center">
          <Link
            to="/"
            className="inline-block px-8 py-4 bg-red-primary/20 border border-red-primary/50 rounded-[20px] font-playfair-sc text-lg text-white hover:bg-red-primary hover:text-neutral-900 transition-all duration-300 hover:border-red-primary"
          >
            ← Back to Home
          </Link>
        </section>
      </div>
    </main>
  )
}

