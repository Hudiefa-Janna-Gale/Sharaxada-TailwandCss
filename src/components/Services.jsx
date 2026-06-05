// List of all services
const services = [
  {
    icon: '🧩',
    title: 'DAPP Development',
    description:
      'A decentralized application (dapp) combines a smart contract and a frontend user interface. We specialize in building secure, scalable, and intuitive interfaces for the blockchain ecosystem.',
    link: true,
    featured: true,
  },
  {
    icon: '🌐',
    title: 'Web 3.0 Development',
    description:
      'Web 3.0 is the third generation of internet services focused on understanding and analyzing data to provide a semantic web. Our team integrates AI and decentralized protocols to create more human-centric experiences.',
    featured: true,
  },
  {
    icon: '🔍',
    title: 'Project Audit',
    description:
      'A Project Audit is a formal review of a project to assess the extent to which project management standards are being upheld. We provide comprehensive reports to ensure your roadmap stays on track.',
  },
  {
    icon: '🛡️',
    title: 'Security & Hacking',
    description:
      'Exploring methods for breaching defenses and identifying vulnerabilities to build more resilient systems. We perform white-hat penetration testing to harden your infrastructure against evolving cyber threats.',
  },
  {
    icon: '🤖',
    title: 'Bot Development',
    description:
      'Advanced software tools that eliminate manual work and accelerate development processes. From trading bots to workflow automation, we streamline your operations.',
  },
]

function ServiceCard({ icon, title, description, link, featured }) {
  return (
    <div
      className={`p-6 rounded-xl border ${
        featured ? 'border-blue-200 bg-blue-50' : 'border-gray-200 bg-white'
      }`}
    >
      <span className="text-2xl">{icon}</span>
      <h3 className="mt-3 font-semibold text-gray-900">{title}</h3>
      <p className="mt-2 text-sm text-gray-500 leading-relaxed">{description}</p>
      {link && (
        <a href="#" className="mt-3 inline-block text-sm text-blue-600">
          Learn more →
        </a>
      )}
    </div>
  )
}

export default function Services() {
  // First two cards are "featured" — shown in a 2-column row
  const featured = services.filter((s) => s.featured)
  // Remaining cards shown in a 3-column row
  const rest = services.filter((s) => !s.featured)

  return (
    <section className="px-8 pb-12 space-y-6">
      {/* Top row — 2 cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {featured.map((s) => (
          <ServiceCard key={s.title} {...s} />
        ))}
      </div>

      {/* Bottom row — 3 cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {rest.map((s) => (
          <ServiceCard key={s.title} {...s} />
        ))}
      </div>
    </section>
  )
}
