export default function Footer() {
  return (
    <footer className="px-8 py-8 border-t border-gray-200 flex flex-col md:flex-row justify-between text-sm text-gray-500">
      {/* Left */}
      <div className="max-w-xs">
        <span className="font-bold text-gray-900">TechNexus</span>
        <p className="mt-1">
          Building the digital foundations of tomorrow through expertise and
          innovation.
        </p>
      </div>

      {/* Right */}
      <div className="mt-4 md:mt-0 space-y-1 text-right">
        <div className="flex gap-4 justify-end">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Contact Us</a>
        </div>
        <p>© 2024 TechNexus Innovations. All rights reserved.</p>
      </div>
    </footer>
  )
}
