export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4 border-b border-gray-200">
      {/* Logo */}
      <span className="text-blue-600 font-bold text-lg">TechNexus</span>

      {/* Links */}
      <div className="flex gap-6 text-sm text-gray-600">
        <a href="#">Services</a>
        <a href="#">About</a>
        <a href="#">Projects</a>
        <a href="#">Team</a>
      </div>

      {/* Button */}
      <button className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg">
        Get Started
      </button>
    </nav>
  )
}
