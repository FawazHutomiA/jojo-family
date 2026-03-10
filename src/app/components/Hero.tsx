import { Link } from 'react-router';

export function Hero() {
  return (
    <div className="relative h-screen overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1754948977336-2a166758a4aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHN1bnJpc2UlMjBhZHZlbnR1cmV8ZW58MXx8fHwxNzczMTI2MTc4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Mountain sunrise adventure"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center px-4 text-white">
        <h1 className="text-6xl md:text-8xl font-bold mb-4 text-center tracking-tight">
          JOJO FAMILY
        </h1>
        <p className="text-xl md:text-2xl mb-2 text-center tracking-widest uppercase text-white/90">
          Adventure Gallery
        </p>
        <div className="w-24 h-1 bg-white/80 mt-6"></div>
        <Link 
          to="/gallery"
          className="mt-12 px-8 py-4 bg-white text-black uppercase tracking-widest hover:bg-neutral-200 transition-colors"
        >
          Explore Full Gallery
        </Link>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/60 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/60 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}