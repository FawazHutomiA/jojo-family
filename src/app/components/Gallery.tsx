import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';

interface Adventure {
  id: number;
  title: string;
  location: string;
  date: string;
  image: string;
  category: 'mountain' | 'camping' | 'water' | 'forest';
}

const adventures: Adventure[] = [
  {
    id: 1,
    title: 'Sunrise Summit',
    location: 'Mount Everest Base Camp',
    date: 'March 2026',
    image: 'https://images.unsplash.com/photo-1754948977336-2a166758a4aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHN1bnJpc2UlMjBhZHZlbnR1cmV8ZW58MXx8fHwxNzczMTI2MTc4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'mountain'
  },
  {
    id: 2,
    title: 'Brotherhood Camp',
    location: 'Yosemite National Park',
    date: 'February 2026',
    image: 'https://images.unsplash.com/photo-1656764984940-7513c4c31f0f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1waW5nJTIwZnJpZW5kcyUyMG5hdHVyZXxlbnwxfHx8fDE3NzMxMjYxNzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'camping'
  },
  {
    id: 3,
    title: 'Above the Clouds',
    location: 'Swiss Alps',
    date: 'January 2026',
    image: 'https://images.unsplash.com/photo-1662232718117-066c5f650ac6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWtpbmclMjBtaXN0eSUyMGNsb3Vkc3xlbnwxfHx8fDE3NzMxMjYxNzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'mountain'
  },
  {
    id: 4,
    title: 'Waterfall Quest',
    location: 'Iceland',
    date: 'December 2025',
    image: 'https://images.unsplash.com/photo-1605915517089-c9b000a7d032?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlcmZhbGwlMjBleHBsb3JhdGlvbiUyMGFkdmVudHVyZXxlbnwxfHx8fDE3NzMxMjYxODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'water'
  },
  {
    id: 5,
    title: 'Forest Trail',
    location: 'Amazon Rainforest',
    date: 'November 2025',
    image: 'https://images.unsplash.com/photo-1623721854453-93a8ad273d16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjB0cmFpbCUyMGhpa2luZ3xlbnwxfHx8fDE3NzMwNDkxMTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'forest'
  },
  {
    id: 6,
    title: 'Starlit Campfire',
    location: 'Sahara Desert',
    date: 'October 2025',
    image: 'https://images.unsplash.com/photo-1663606371066-365e79989fe4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1wZmlyZSUyMG5pZ2h0JTIwc3RhcnN8ZW58MXx8fHwxNzczMDY3NzE5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'camping'
  },
  {
    id: 7,
    title: 'Peak Conquest',
    location: 'Rocky Mountains',
    date: 'September 2025',
    image: 'https://images.unsplash.com/photo-1667899984154-186db86d1bce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHBlYWslMjBjbGltYmVyc3xlbnwxfHx8fDE3NzMxMjYxODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'mountain'
  },
  {
    id: 8,
    title: 'River Rapids',
    location: 'Colorado River',
    date: 'August 2025',
    image: 'https://images.unsplash.com/photo-1620466459351-ddaaea83a653?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXZlciUyMGtheWFraW5nJTIwYWR2ZW50dXJlfGVufDF8fHx8MTc3MzEyNjE4MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'water'
  },
  {
    id: 9,
    title: 'Coastal Sunset',
    location: 'Pacific Coast',
    date: 'July 2025',
    image: 'https://images.unsplash.com/photo-1642425145460-19c1976d8b23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW5zZXQlMjBiZWFjaCUyMGV4cGVkaXRpb258ZW58MXx8fHwxNzczMTI2MTgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'water'
  },
  {
    id: 10,
    title: 'Wilderness Camp',
    location: 'Canadian Rockies',
    date: 'June 2025',
    image: 'https://images.unsplash.com/photo-1546019170-335d69036b46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aWxkZXJuZXNzJTIwY2FtcGluZyUyMHRlbnR8ZW58MXx8fHwxNzczMTI2MTgyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'camping'
  },
  {
    id: 11,
    title: 'Snow Adventure',
    location: 'Norwegian Fjords',
    date: 'May 2025',
    image: 'https://images.unsplash.com/photo-1546403783-47d66388dc35?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbm93JTIwbW91bnRhaW4lMjBhZHZlbnR1cmV8ZW58MXx8fHwxNzczMTI2MTgyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'mountain'
  },
  {
    id: 12,
    title: 'Journey Begins',
    location: 'Patagonia',
    date: 'April 2025',
    image: 'https://images.unsplash.com/photo-1711277270452-fa90b7480e0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZHZlbnR1cmUlMjBiYWNrcGFjayUyMGpvdXJuZXl8ZW58MXx8fHwxNzczMTI2MTgyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'mountain'
  }
];

type FilterCategory = 'all' | 'mountain' | 'camping' | 'water' | 'forest';

export function Gallery() {
  const [filter, setFilter] = useState<FilterCategory>('all');
  const [selectedAdventure, setSelectedAdventure] = useState<Adventure | null>(null);

  const filteredAdventures = filter === 'all' 
    ? adventures 
    : adventures.filter(adventure => adventure.category === filter);

  return (
    <section className="bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl mb-4">Our Adventures</h2>
          <p className="text-neutral-400 max-w-2xl mx-auto">
            Explore our collection of breathtaking moments from expeditions around the world
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {(['all', 'mountain', 'camping', 'water', 'forest'] as FilterCategory[]).map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full text-sm uppercase tracking-wide transition-all ${
                filter === category
                  ? 'bg-white text-black'
                  : 'bg-neutral-800 text-white hover:bg-neutral-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid - Show only first 6 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAdventures.slice(0, 6).map((adventure) => (
            <div
              key={adventure.id}
              className="group cursor-pointer overflow-hidden rounded-lg relative aspect-[4/5]"
              onClick={() => setSelectedAdventure(adventure)}
            >
              <img
                src={adventure.image}
                alt={adventure.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl mb-2">{adventure.title}</h3>
                  <p className="text-sm text-neutral-300">{adventure.location}</p>
                  <p className="text-xs text-neutral-400 mt-1">{adventure.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Link */}
        <div className="text-center mt-12">
          <Link 
            to="/gallery"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black uppercase tracking-widest hover:bg-neutral-200 transition-colors"
          >
            View All Adventures
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>

      {/* Modal/Lightbox */}
      {selectedAdventure && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedAdventure(null)}
        >
          <div className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setSelectedAdventure(null)}
              className="absolute top-4 right-4 text-white text-4xl hover:text-neutral-400 transition-colors"
            >
              ×
            </button>
            <img
              src={selectedAdventure.image}
              alt={selectedAdventure.title}
              className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
            />
            <div className="text-center mt-6">
              <h3 className="text-3xl mb-2">{selectedAdventure.title}</h3>
              <p className="text-lg text-neutral-300">{selectedAdventure.location}</p>
              <p className="text-sm text-neutral-400 mt-1">{selectedAdventure.date}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}