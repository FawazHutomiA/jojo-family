export function About() {
  return (
    <section className="bg-neutral-900 text-white py-20 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl mb-8 text-center">
          Welcome to the Adventure
        </h2>
        <div className="space-y-6 text-lg leading-relaxed text-neutral-300">
          <p>
            Welcome to the <span className="text-white font-semibold">JOJO FAMILY Adventure Gallery</span>, 
            a digital space dedicated to capturing and sharing the unforgettable journeys, breathtaking 
            landscapes, and meaningful moments experienced by our team during our adventures.
          </p>
          <p>
            <span className="text-white font-semibold">JOJO FAMILY</span> is more than just a group of 
            friends—it is a brotherhood built on friendship, courage, and a shared passion for exploring 
            nature. Through this website, we document our expeditions, outdoor challenges, and the 
            incredible places we have discovered together.
          </p>
          <p>
            This gallery serves as a visual storytelling platform where each adventure is preserved through 
            photos, videos, and memories. From the misty sunrise above the clouds to the laughter shared 
            around the campsite, every moment represents a story of perseverance, teamwork, and exploration.
          </p>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-16 text-center">
          <div>
            <div className="text-4xl md:text-5xl text-white mb-2">50+</div>
            <div className="text-sm uppercase tracking-wide text-neutral-400">Expeditions</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl text-white mb-2">12</div>
            <div className="text-sm uppercase tracking-wide text-neutral-400">Team Members</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl text-white mb-2">8</div>
            <div className="text-sm uppercase tracking-wide text-neutral-400">Countries</div>
          </div>
        </div>
      </div>
    </section>
  );
}
