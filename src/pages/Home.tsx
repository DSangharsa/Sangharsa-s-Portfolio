import { Link } from 'react-router-dom'

const navLinks = [
  { label: 'Home', href: '/', isActive: true },
  { label: 'Skills', href: '/skills' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
]

const skillCards = [
  {
    title: 'Interface Craft',
    category: 'Frontend',
    tools: 'HTML • CSS • Motion',
    image: '/skill-html.jpg',
  },
  {
    title: 'Precision Layout',
    category: 'Systems',
    tools: 'CSS Grid • Flex • Tokens',
    image: '/skill-css.jpg',
  },
  {
    title: 'Pixel Narratives',
    category: 'Product',
    tools: 'Figma • Auto Layout • Components',
    image: '/skill-figma.jpg',
  },
  {
    title: 'Visual Lore',
    category: 'Art Direction',
    tools: 'Photoshop • Blend Modes • Textures',
    image: '/skill-ps.jpg',
  },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-900 text-[#f8f8f8] flex flex-col gap-[clamp(4rem,6vw,6rem)] pb-16">
      <header
        className="relative py-[clamp(1.5rem,4vw,3rem)] px-[clamp(1.5rem,8vw,5rem)] pb-[clamp(4rem,8vw,6rem)] min-h-[85vh] bg-[linear-gradient(180deg,rgba(0,0,0,0.6)_10%,rgba(5,5,5,0.85)_70%),url('/hero-bg.jpg')] bg-cover bg-[center_top] border-b border-white/10 overflow-hidden shadow-[inset_0_-30px_60px_rgba(0,0,0,0.9)]"
        id="home"
        aria-label="Sangharsa hero section"
      >
        <div
          className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.15),transparent_45%),radial-gradient(circle_at_80%_10%,rgba(255,32,32,0.25),transparent_40%)] mix-blend-screen"
          aria-hidden
        />
        <div
          className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_60%,rgba(185,0,0,0.35),transparent_55%)] blur-[40px]"
          aria-hidden
        />
        <nav className="relative flex items-center gap-5 py-1 z-[2] flex-col lg:flex-row lg:grid lg:grid-cols-3">
          <Link to="/" className="font-jaini text-[clamp(1.5rem,2.4vw,2rem)] text-[#952020] tracking-[0.08em] no-underline lg:justify-self-start">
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
            className="font-jaini capitalize border-0 py-[0.65rem] px-7 rounded-[13px] bg-red-primary text-neutral-900 text-xl tracking-[0.05em] shadow-[0_4px_18px_rgba(170,0,0,0.4)] cursor-pointer w-full lg:w-auto max-w-[220px] hover:bg-red-active transition-colors no-underline text-center block lg:justify-self-end"
          >
            Contact
          </Link>
        </nav>

        <div className="relative z-[2] mt-[clamp(3rem,6vw,5rem)] mx-auto max-w-[840px] text-center flex flex-col gap-6">
          <h1 className="font-playfair font-extrabold text-[clamp(2.5rem,4vw,3.5rem)] leading-tight m-0">
            Hi, I'm Sang — a Frontend Designer & Creator.
          </h1>
          <p className="font-playfair-sc text-[clamp(1.2rem,2vw,1.75rem)] text-white/80 mx-auto max-w-[900px] m-0">
            I craft clean, user-friendly interfaces that blend design and
            functionality.
          </p>
          <Link
            to="/projects"
            className="relative border-0 bg-transparent p-0 cursor-pointer font-inherit self-center no-underline block"
          >
            <span
              className="absolute inset-0 block min-w-[280px] py-[0.9rem] px-11 rounded-[20px] font-playfair-sc text-[clamp(1.25rem,2vw,2rem)] tracking-[0.05em] capitalize text-center bg-red-primary text-red-deep blur-[1px] shadow-[0_4px_25px_rgba(0,0,0,0.5)] sm:min-w-[220px] sm:px-6"
              aria-hidden
            >
              Enter My Realm
            </span>
            <span className="relative block min-w-[280px] py-[0.9rem] px-11 rounded-[20px] font-playfair-sc text-[clamp(1.25rem,2vw,2rem)] tracking-[0.05em] capitalize text-center bg-gradient-to-br from-[#1b0000] to-black text-white border-2 border-white/10 shadow-[inset_0_0_20px_rgba(102,0,0,0.7)] sm:min-w-[220px] sm:px-6 z-10 transition-all duration-300 hover:bg-red-primary hover:text-white hover:border-red-primary">
              Enter My Realm
            </span>
          </Link>
          <button
            onClick={(e) => {
              e.preventDefault()
              const aboutSection = document.getElementById('about')
              if (aboutSection) {
                aboutSection.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start',
                })
              }
            }}
            className="mt-8 flex flex-col items-center gap-3 text-white/70 hover:text-red-active transition-colors duration-300 cursor-pointer group relative z-10 bg-transparent border-0 p-0"
            aria-label="Scroll down"
          >
            <div className="relative animate-bounce">
              <svg
                className="w-10 h-10 group-hover:scale-110 transition-transform duration-300 drop-shadow-[0_0_8px_rgba(170,0,0,0.5)]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
              >
                <path d="M12 3v18M19 10l-7 7-7-7" />
              </svg>
              <div className="absolute inset-0 w-10 h-10 blur-sm opacity-30 group-hover:opacity-60 transition-opacity duration-300">
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 3v18M19 10l-7 7-7-7" />
                </svg>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-current opacity-40 group-hover:opacity-100 group-hover:bg-red-active transition-all duration-300"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-current opacity-60 group-hover:opacity-100 group-hover:bg-red-active transition-all duration-300"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-current opacity-80 group-hover:opacity-100 group-hover:bg-red-active transition-all duration-300"></div>
            </div>
          </button>
        </div>
      </header>

      <section
        className="relative px-[clamp(1.5rem,8vw,6rem)] grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-[clamp(1.5rem,3vw,3rem)] items-stretch sm:px-4 overflow-hidden"
        id="about"
        aria-labelledby="about-title"
      >
        {/* Fire Sparks and Fog for About Section */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute inset-0 fog-layer"></div>
          <div className="absolute inset-0 fog-layer fog-delay-1"></div>
          <div className="absolute inset-0 fire-container">
            {[...Array(15)].map((_, i) => (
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
        <div className="relative z-10 bg-[rgba(5,5,5,0.65)] border border-[rgba(252,46,46,0.35)] rounded-3xl p-[clamp(1.5rem,3vw,2.75rem)] shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-[18px]">
          <p className="font-jaini text-red-active tracking-[0.08em] mb-1 uppercase">
            About
          </p>
          <h2
            id="about-title"
            className="font-playfair-sc text-[clamp(1.8rem,3vw,2.4rem)] m-0 mb-4"
          >
            About the Creator
          </h2>
          <p className="font-playfair text-[clamp(1.1rem,1.4vw,1.35rem)] text-white/80 leading-relaxed m-0">
            I'm Sang, a frontend designer who loves building immersive digital
            experiences. My work blends creativity with precision — crafting
            interfaces that not only look good, but feel alive. From UI design
            to front-end code, I focus on bringing ideas to life with elegance
            and detail.
          </p>
        </div>
        <div
          className="relative z-10 rounded-3xl bg-[linear-gradient(140deg,rgba(0,0,0,0.65),rgba(5,0,0,0.4)),url('/about-panel.jpg')] bg-cover bg-center min-h-[320px] border border-white/10 overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.5)]"
          role="presentation"
          aria-hidden
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.25),transparent_55%),radial-gradient(circle_at_20%_70%,rgba(186,0,0,0.35),transparent_60%)] blur-[20px]" />
        </div>
      </section>

      <div className="flex justify-center py-8">
        <button
          onClick={(e) => {
            e.preventDefault()
            const skillsSection = document.getElementById('skills')
            if (skillsSection) {
              skillsSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
              })
            }
          }}
          className="flex flex-col items-center gap-3 text-white/70 hover:text-red-active transition-colors duration-300 cursor-pointer group relative z-10 bg-transparent border-0 p-0"
          aria-label="Scroll down"
        >
          <div className="relative animate-bounce">
            <svg
              className="w-10 h-10 group-hover:scale-110 transition-transform duration-300 drop-shadow-[0_0_8px_rgba(170,0,0,0.5)]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <path d="M12 3v18M19 10l-7 7-7-7" />
            </svg>
            <div className="absolute inset-0 w-10 h-10 blur-sm opacity-30 group-hover:opacity-60 transition-opacity duration-300">
              <svg
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
              >
                <path d="M12 3v18M19 10l-7 7-7-7" />
              </svg>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-current opacity-40 group-hover:opacity-100 group-hover:bg-red-active transition-all duration-300"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-current opacity-60 group-hover:opacity-100 group-hover:bg-red-active transition-all duration-300"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-current opacity-80 group-hover:opacity-100 group-hover:bg-red-active transition-all duration-300"></div>
          </div>
        </button>
      </div>

      <section
        className="relative px-[clamp(1.5rem,8vw,6rem)] flex flex-col gap-6 sm:px-4 overflow-hidden"
        id="skills"
        aria-labelledby="skills-title"
      >
        {/* Fire Sparks and Fog for Skills Section */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute inset-0 fog-layer"></div>
          <div className="absolute inset-0 fog-layer fog-delay-1"></div>
          <div className="absolute inset-0 fire-container">
            {[...Array(15)].map((_, i) => (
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
        <div className="relative z-10">
        <p className="font-jaini text-red-active tracking-[0.08em] mb-1 uppercase">
          Craft
        </p>
        <h2
          id="skills-title"
          className="font-playfair-sc text-[clamp(1.8rem,2.6vw,2.4rem)] m-0"
        >
          Skills:
        </h2>
        <div className="grid gap-5 grid-cols-[repeat(auto-fit,minmax(180px,180px))] justify-center max-w-5xl mx-auto">
          {skillCards.map((skill) => (
            <article
              key={skill.title}
              className="relative w-[180px] h-[261px] rounded-[28px] overflow-hidden bg-cover bg-center border border-white/10 shadow-[0_25px_50px_rgba(0,0,0,0.55)] transition-all duration-300 hover:scale-105 hover:shadow-[0_35px_70px_rgba(170,0,0,0.4)] hover:border-red-active/50 cursor-pointer group"
              style={{ backgroundImage: `url(${skill.image})` }}
            >
              <div className="absolute inset-0 p-6 bg-gradient-to-b from-black/10 to-black/85 flex flex-col justify-end gap-1 transition-all duration-300 opacity-0 group-hover:opacity-100 group-hover:from-black/5 group-hover:to-black/90">
                <p className="font-jaini text-red-active tracking-[0.1em] uppercase m-0 transition-all duration-300 group-hover:text-red-active">
                  {skill.category}
                </p>
                <h3 className="m-0 font-playfair text-2xl transition-all duration-300 group-hover:translate-y-[-2px]">
                  {skill.title}
                </h3>
                <p className="m-0 font-playfair text-white/80 text-base transition-all duration-300 group-hover:text-white/90">
                  {skill.tools}
                </p>
              </div>
            </article>
          ))}
        </div>
        <div className="flex justify-center mt-8">
          <Link
            to="/skills"
            className="px-8 py-4 bg-red-primary/20 border border-red-primary/50 rounded-[20px] font-playfair-sc text-lg text-white hover:bg-red-primary hover:text-neutral-900 transition-all duration-300 hover:border-red-primary"
          >
            Explore All Skills →
          </Link>
        </div>
        </div>
      </section>

      <section
        className="mt-4 py-12 text-center text-white/80 relative px-[clamp(1.5rem,8vw,6rem)] sm:px-4"
        id="projects"
        aria-label="Projects teaser section"
      >
        <div
          className="absolute inset-0 bg-[radial-gradient(circle,rgba(186,0,0,0.2),transparent_65%)] blur-[30px]"
          aria-hidden
        />
        <Link
          to="/projects"
          className="relative inline-block px-8 py-4 bg-red-primary/20 border border-red-primary/50 rounded-[20px] font-playfair-sc text-xl tracking-[0.1em] uppercase text-white hover:bg-red-primary hover:text-neutral-900 transition-all duration-300 hover:border-red-primary"
        >
          Explore My Projects →
        </Link>
      </section>
    </main>
  )
}

