import { Link } from 'react-router-dom'

const navLinks = [
  { label: 'Home', href: '/', isActive: false },
  { label: 'Skills', href: '/skills' },
  { label: 'Projects', href: '/projects', isActive: true },
  { label: 'About', href: '/about' },
]

const projects = [
  {
    title: 'Event Management System',
    type: 'Web Application',
    description:
      'A comprehensive web-based platform for managing events, attendees, and schedules. Built with modern technologies to streamline event planning and execution.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Tailwind CSS'],
    features: [
      'Event Creation & Management',
      'Attendee Registration',
      'Real-time Updates',
      'Dashboard Analytics',
    ],
  },
  {
    title: 'Courier Management System',
    type: 'Web Application',
    description:
      'An efficient web-based solution for managing courier services, tracking shipments, and handling logistics. Designed to optimize delivery operations.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Express', 'Material UI'],
    features: [
      'Shipment Tracking',
      'Route Optimization',
      'Delivery Status Updates',
      'Customer Portal',
    ],
  },
]

export default function Projects() {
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
            Portfolio
          </p>
          <h1 className="font-playfair-sc text-[clamp(3rem,6vw,5rem)] mb-6 leading-tight">
            My Projects
          </h1>
          <p className="font-playfair text-[clamp(1.2rem,2vw,1.5rem)] text-white/70 max-w-2xl mx-auto">
            Web-based solutions crafted with precision and passion
          </p>
        </section>

        {/* Projects Grid */}
        <section className="px-[clamp(1.5rem,8vw,6rem)] pb-20">
          <div className="max-w-6xl mx-auto grid gap-12 md:grid-cols-1 lg:grid-cols-2">
            {projects.map((project, index) => (
              <article
                key={project.title}
                className="bg-[rgba(5,5,5,0.75)] border border-[rgba(252,46,46,0.3)] rounded-3xl p-8 backdrop-blur-[20px] shadow-[0_25px_60px_rgba(0,0,0,0.6)] hover:border-red-active/50 transition-all duration-300 hover:shadow-[0_35px_80px_rgba(170,0,0,0.3)] group"
                style={{
                  animationDelay: `${index * 0.2}s`,
                }}
              >
                <div className="mb-6">
                  <p className="font-jaini text-red-active tracking-[0.1em] uppercase text-sm mb-2">
                    {project.type}
                  </p>
                  <h2 className="font-playfair-sc text-[clamp(2rem,3vw,2.5rem)] mb-4">
                    {project.title}
                  </h2>
                  <p className="font-playfair text-white/80 leading-relaxed text-lg">
                    {project.description}
                  </p>
                </div>

                <div className="mb-6">
                  <h3 className="font-playfair-sc text-xl mb-3 text-white/90">
                    Technologies
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-4 py-2 bg-red-primary/20 border border-red-primary/30 rounded-lg font-playfair text-sm text-red-active"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-playfair-sc text-xl mb-3 text-white/90">
                    Key Features
                  </h3>
                  <ul className="space-y-2">
                    {project.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="font-playfair text-white/70 flex items-start gap-3"
                      >
                        <span className="text-red-active mt-1">▸</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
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

