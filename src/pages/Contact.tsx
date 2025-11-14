import { Link } from 'react-router-dom'
import { useState } from 'react'

const navLinks = [
  { label: 'Home', href: '/', isActive: false },
  { label: 'Skills', href: '/skills' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
]

const socialLinks = [
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/sangharsa/',
    icon: (
      <svg
        className="w-6 h-6"
        fill="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: 'WhatsApp',
    url: 'https://wa.me/9763581305',
    icon: (
      <svg
        className="w-6 h-6"
        fill="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
      </svg>
    ),
  },
]

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const { name, email, subject, message } = formData
    const mailtoLink = `mailto:sangharsatamang980@gmail.com?subject=${encodeURIComponent(
      subject || `Contact from ${name}`
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    )}`
    window.location.href = mailtoLink
  }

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
            Connect
          </p>
          <h1 className="font-playfair-sc text-[clamp(3rem,6vw,5rem)] mb-6 leading-tight">
            Get In Touch
          </h1>
          <p className="font-playfair text-[clamp(1.2rem,2vw,1.5rem)] text-white/70 max-w-2xl mx-auto">
            Let's collaborate and bring your ideas to life
          </p>
        </section>

        {/* Contact Content */}
        <section className="px-[clamp(1.5rem,8vw,6rem)] pb-20">
          <div className="max-w-4xl mx-auto grid gap-8 md:grid-cols-2">
            {/* Contact Form */}
            <article className="bg-[rgba(5,5,5,0.75)] border border-[rgba(252,46,46,0.3)] rounded-3xl p-8 backdrop-blur-[20px] shadow-[0_25px_60px_rgba(0,0,0,0.6)]">
              <h2 className="font-playfair-sc text-2xl mb-6">Send a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block font-playfair text-sm mb-2 text-white/80"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-neutral-800/50 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-red-primary/50 transition-colors"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block font-playfair text-sm mb-2 text-white/80"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-neutral-800/50 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-red-primary/50 transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="subject"
                    className="block font-playfair text-sm mb-2 text-white/80"
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-neutral-800/50 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-red-primary/50 transition-colors"
                    placeholder="Subject"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block font-playfair text-sm mb-2 text-white/80"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-neutral-800/50 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-red-primary/50 transition-colors resize-none"
                    placeholder="Your message here..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-red-primary text-neutral-900 rounded-[20px] font-playfair-sc text-lg hover:bg-red-active transition-all duration-300 shadow-[0_4px_18px_rgba(170,0,0,0.4)]"
                >
                  Send Message
                </button>
              </form>
            </article>

            {/* Social Links */}
            <article className="bg-[rgba(5,5,5,0.75)] border border-[rgba(252,46,46,0.3)] rounded-3xl p-8 backdrop-blur-[20px] shadow-[0_25px_60px_rgba(0,0,0,0.6)]">
              <h2 className="font-playfair-sc text-2xl mb-6">Connect With Me</h2>
              <div className="space-y-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-neutral-800/30 border border-white/10 rounded-xl hover:border-red-primary/50 hover:bg-red-primary/10 transition-all duration-300 group"
                  >
                    <div className="text-red-active group-hover:scale-110 transition-transform">
                      {social.icon}
                    </div>
                    <div>
                      <p className="font-playfair-sc text-lg text-white group-hover:text-red-active transition-colors">
                        {social.name}
                      </p>
                      {social.name === 'WhatsApp' && (
                        <p className="font-playfair text-sm text-white/60">
                          9763581305
                        </p>
                      )}
                    </div>
                  </a>
                ))}
              </div>
            </article>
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

