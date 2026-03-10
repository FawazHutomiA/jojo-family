export function Footer() {
  return (
    <footer className="bg-neutral-900 text-white py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-xl mb-4">JOJO FAMILY</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              A brotherhood of adventurers exploring the world's most breathtaking landscapes and creating unforgettable memories together.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl mb-4">Explore</h3>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li><a href="#" className="hover:text-white transition-colors">Latest Adventures</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Team Members</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Expedition Calendar</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Join Us</a></li>
            </ul>
          </div>

          {/* Values */}
          <div>
            <h3 className="text-xl mb-4">Our Values</h3>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li>🏔️ Courage</li>
              <li>🤝 Brotherhood</li>
              <li>🌍 Exploration</li>
              <li>💪 Perseverance</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-800 pt-8 text-center text-sm text-neutral-500">
          <p>© 2026 JOJO FAMILY. Every adventure tells a story.</p>
        </div>
      </div>
    </footer>
  );
}
