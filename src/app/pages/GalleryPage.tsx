import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowLeft, Search, Calendar, MapPin, Grid3x3, Rows3 } from 'lucide-react';
import { Footer } from '../components/Footer';
import { AdventureModal } from '../components/AdventureModal';

interface Adventure {
  id: number;
  title: string;
  location: string;
  date: string;
  image: string;
  images: string[];
  category: 'mountain' | 'camping' | 'water' | 'forest';
  description: string;
}

const adventures: Adventure[] = [
  {
    id: 1,
    title: 'Sunrise Summit',
    location: 'Mount Everest Base Camp',
    date: 'March 2026',
    image: 'https://images.unsplash.com/photo-1754948977336-2a166758a4aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHN1bnJpc2UlMjBhZHZlbnR1cmV8ZW58MXx8fHwxNzczMTI2MTc4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    images: [
      'https://images.unsplash.com/photo-1754948977336-2a166758a4aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHN1bnJpc2UlMjBhZHZlbnR1cmV8ZW58MXx8fHwxNzczMTI2MTc4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1697746149225-63a33bcb2ea4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxldmVyZXN0JTIwYmFzZSUyMGNhbXAlMjB0cmVrfGVufDF8fHx8MTc3MzEyNzA5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1583192878972-dc78d0da3b75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHN1bW1pdCUyMGNsaW1iZXJzfGVufDF8fHx8MTc3MzEyNzA5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1573203655376-9089488d1f72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaW1hbGF5YSUyMHRlbnQlMjBjYW1wfGVufDF8fHx8MTc3MzEyNzA5OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    ],
    category: 'mountain',
    description: 'An epic journey to witness the sunrise from one of the highest points on Earth.'
  },
  {
    id: 2,
    title: 'Brotherhood Camp',
    location: 'Yosemite National Park',
    date: 'February 2026',
    image: 'https://images.unsplash.com/photo-1656764984940-7513c4c31f0f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1waW5nJTIwZnJpZW5kcyUyMG5hdHVyZXxlbnwxfHx8fDE3NzMxMjYxNzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    images: [
      'https://images.unsplash.com/photo-1656764984940-7513c4c31f0f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1waW5nJTIwZnJpZW5kcyUyMG5hdHVyZXxlbnwxfHx8fDE3NzMxMjYxNzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1511225070737-5af5ac9a690d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3NlbWl0ZSUyMGNhbXBpbmclMjBmcmllbmRzfGVufDF8fHx8MTc3MzEyNzA5OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1727640826445-1672a9c4da75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1wc2l0ZSUyMHRlbnRzJTIwbW91bnRhaW5zfGVufDF8fHx8MTc3MzEyNzEwMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1623352209537-03107acd72cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmllbmRzJTIwaGlraW5nJTIwYWR2ZW50dXJlfGVufDF8fHx8MTc3MzA3OTI2M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    ],
    category: 'camping',
    description: 'A weekend of bonding, storytelling, and outdoor adventures in Yosemite.'
  },
  {
    id: 3,
    title: 'Above the Clouds',
    location: 'Swiss Alps',
    date: 'January 2026',
    image: 'https://images.unsplash.com/photo-1662232718117-066c5f650ac6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWtpbmclMjBtaXN0eSUyMGNsb3Vkc3xlbnwxfHx8fDE3NzMxMjYxNzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    images: [
      'https://images.unsplash.com/photo-1662232718117-066c5f650ac6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWtpbmclMjBtaXN0eSUyMGNsb3Vkc3xlbnwxfHx8fDE3NzMxMjYxNzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1722478603672-364746382a31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzd2lzcyUyMGFscHMlMjBtb3VudGFpbnxlbnwxfHx8fDE3NzMwNjY2Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1648847673583-5c8afff8527a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbHBpbmUlMjBoaWtpbmclMjB0cmFpbHxlbnwxfHx8fDE3NzMxMjcxMDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    ],
    category: 'mountain',
    description: 'Hiking through misty clouds in the breathtaking Swiss Alps.'
  },
  {
    id: 4,
    title: 'Waterfall Quest',
    location: 'Iceland',
    date: 'December 2025',
    image: 'https://images.unsplash.com/photo-1605915517089-c9b000a7d032?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlcmZhbGwlMjBleHBsb3JhdGlvbiUyMGFkdmVudHVyZXxlbnwxfHx8fDE3NzMxMjYxODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    images: [
      'https://images.unsplash.com/photo-1605915517089-c9b000a7d032?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlcmZhbGwlMjBleHBsb3JhdGlvbiUyMGFkdmVudHVyZXxlbnwxfHx8fDE3NzMxMjYxODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1671273257845-a6032cdbec6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2VsYW5kJTIwd2F0ZXJmYWxsJTIwbGFuZHNjYXBlfGVufDF8fHx8MTc3MzA0MTY4OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1664305722545-03242c224db4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2VsYW5kJTIwbmF0dXJlJTIwZ2VvdGhlcm1hbHxlbnwxfHx8fDE3NzMxMjcxMDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    ],
    category: 'water',
    description: 'Exploring Iceland\'s magnificent waterfalls and volcanic landscapes.'
  },
  {
    id: 5,
    title: 'Forest Trail',
    location: 'Amazon Rainforest',
    date: 'November 2025',
    image: 'https://images.unsplash.com/photo-1623721854453-93a8ad273d16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjB0cmFpbCUyMGhpa2luZ3xlbnwxfHx8fDE3NzMwNDkxMTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    images: [
      'https://images.unsplash.com/photo-1623721854453-93a8ad273d16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjB0cmFpbCUyMGhpa2luZ3xlbnwxfHx8fDE3NzMwNDkxMTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1656955191761-794c5160a23d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyYWluZm9yZXN0JTIwanVuZ2xlJTIwcGF0hxlbnwxfHx8fDE3NzMxMjcxMDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1727900420525-239d90c53e0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbWF6b24lMjB3aWxkbGlmZSUyMG5hdHVyZXxlbnwxfHx8fDE3NzMxMjcxMDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    ],
    category: 'forest',
    description: 'Deep into the heart of the Amazon, discovering nature at its wildest.'
  },
  {
    id: 6,
    title: 'Starlit Campfire',
    location: 'Sahara Desert',
    date: 'October 2025',
    image: 'https://images.unsplash.com/photo-1663606371066-365e79989fe4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1wZmlyZSUyMG5pZ2h0JTIwc3RhcnN8ZW58MXx8fHwxNzczMDY3NzE5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    images: [
      'https://images.unsplash.com/photo-1663606371066-365e79989fe4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1wZmlyZSUyMG5pZ2h0JTIwc3RhcnN8ZW58MXx8fHwxNzczMDY3NzE5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    ],
    category: 'camping',
    description: 'Nights under a billion stars in the vast Sahara Desert.'
  },
  {
    id: 7,
    title: 'Peak Conquest',
    location: 'Rocky Mountains',
    date: 'September 2025',
    image: 'https://images.unsplash.com/photo-1667899984154-186db86d1bce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHBlYWslMjBjbGltYmVyc3xlbnwxfHx8fDE3NzMxMjYxODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    images: [
      'https://images.unsplash.com/photo-1667899984154-186db86d1bce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHBlYWslMjBjbGltYmVyc3xlbnwxfHx8fDE3NzMxMjYxODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    ],
    category: 'mountain',
    description: 'Conquering challenging peaks in the majestic Rocky Mountains.'
  },
  {
    id: 8,
    title: 'River Rapids',
    location: 'Colorado River',
    date: 'August 2025',
    image: 'https://images.unsplash.com/photo-1620466459351-ddaaea83a653?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXZlciUyMGtheWFraW5nJTIwYWR2ZW50dXJlfGVufDF8fHx8MTc3MzEyNjE4MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    images: [
      'https://images.unsplash.com/photo-1620466459351-ddaaea83a653?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXZlciUyMGtheWFraW5nJTIwYWR2ZW50dXJlfGVufDF8fHx8MTc3MzEyNjE4MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    ],
    category: 'water',
    description: 'Thrilling whitewater kayaking through the Colorado River rapids.'
  },
  {
    id: 9,
    title: 'Coastal Sunset',
    location: 'Pacific Coast',
    date: 'July 2025',
    image: 'https://images.unsplash.com/photo-1642425145460-19c1976d8b23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW5zZXQlMjBiZWFjaCUyMGV4cGVkaXRpb258ZW58MXx8fHwxNzczMTI2MTgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    images: [
      'https://images.unsplash.com/photo-1642425145460-19c1976d8b23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW5zZXQlMjBiZWFjaCUyMGV4cGVkaXRpb258ZW58MXx8fHwxNzczMTI2MTgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    ],
    category: 'water',
    description: 'Following the Pacific coastline to witness stunning sunsets.'
  },
  {
    id: 10,
    title: 'Wilderness Camp',
    location: 'Canadian Rockies',
    date: 'June 2025',
    image: 'https://images.unsplash.com/photo-1546019170-335d69036b46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aWxkZXJuZXNzJTIwY2FtcGluZyUyMHRlbnR8ZW58MXx8fHwxNzczMTI2MTgyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'camping',
    description: 'Remote wilderness camping in the pristine Canadian Rockies.'
  },
  {
    id: 11,
    title: 'Snow Adventure',
    location: 'Norwegian Fjords',
    date: 'May 2025',
    image: 'https://images.unsplash.com/photo-1546403783-47d66388dc35?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbm93JTIwbW91bnRhaW4lMjBhZHZlbnR1cmV8ZW58MXx8fHwxNzczMTI2MTgyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'mountain',
    description: 'Winter adventures in the snow-covered Norwegian fjords.'
  },
  {
    id: 12,
    title: 'Journey Begins',
    location: 'Patagonia',
    date: 'April 2025',
    image: 'https://images.unsplash.com/photo-1711277270452-fa90b7480e0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZHZlbnR1cmUlMjBiYWNrcGFjayUyMGpvdXJuZXl8ZW58MXx8fHwxNzczMTI2MTgyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'mountain',
    description: 'The beginning of our epic Patagonia expedition through rugged terrain.'
  }
];

type FilterCategory = 'all' | 'mountain' | 'camping' | 'water' | 'forest';
type ViewMode = 'grid' | 'list';

export function GalleryPage() {
  const [filter, setFilter] = useState<FilterCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAdventure, setSelectedAdventure] = useState<Adventure | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  const filteredAdventures = adventures.filter(adventure => {
    const matchesFilter = filter === 'all' || adventure.category === filter;
    const matchesSearch = adventure.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          adventure.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-black/95 backdrop-blur-sm border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link 
              to="/" 
              className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </Link>
            <h1 className="text-2xl">JOJO FAMILY Gallery</h1>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
        </div>
      </header>

      {/* Controls */}
      <div className="bg-neutral-900/50 border-b border-neutral-800 sticky top-[73px] z-30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-6">
          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500" />
              <input
                type="text"
                placeholder="Search by title or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-500 transition-colors"
              />
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2">
              {(['all', 'mountain', 'camping', 'water', 'forest'] as FilterCategory[]).map((category) => (
                <button
                  key={category}
                  onClick={() => setFilter(category)}
                  className={`px-4 py-2 rounded-lg text-sm uppercase tracking-wide transition-all ${
                    filter === category
                      ? 'bg-white text-black'
                      : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center gap-2 bg-neutral-800 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded transition-colors ${
                  viewMode === 'grid' ? 'bg-neutral-700 text-white' : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Grid3x3 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded transition-colors ${
                  viewMode === 'list' ? 'bg-neutral-700 text-white' : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Rows3 className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-4 text-sm text-neutral-400">
            Showing {filteredAdventures.length} {filteredAdventures.length === 1 ? 'adventure' : 'adventures'}
          </div>
        </div>
      </div>

      {/* Gallery Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        {filteredAdventures.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl text-neutral-400">No adventures found matching your criteria.</p>
          </div>
        ) : viewMode === 'grid' ? (
          /* Grid View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAdventures.map((adventure) => (
              <div
                key={adventure.id}
                className="group cursor-pointer overflow-hidden rounded-lg relative aspect-[4/5] bg-neutral-900"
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
                    <div className="flex items-center gap-2 text-sm text-neutral-300 mb-2">
                      <MapPin className="w-4 h-4" />
                      <span>{adventure.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-neutral-400">
                      <Calendar className="w-4 h-4" />
                      <span>{adventure.date}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* List View */
          <div className="space-y-4">
            {filteredAdventures.map((adventure) => (
              <div
                key={adventure.id}
                className="group cursor-pointer overflow-hidden rounded-lg bg-neutral-900 hover:bg-neutral-800 transition-colors"
                onClick={() => setSelectedAdventure(adventure)}
              >
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-80 h-64 md:h-auto overflow-hidden">
                    <img
                      src={adventure.image}
                      alt={adventure.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="flex-1 p-6 flex flex-col justify-center">
                    <h3 className="text-2xl mb-3">{adventure.title}</h3>
                    <p className="text-neutral-400 mb-4">{adventure.description}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-neutral-400">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>{adventure.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{adventure.date}</span>
                      </div>
                      <div className="px-3 py-1 bg-neutral-800 rounded-full text-xs uppercase tracking-wide">
                        {adventure.category}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Modal/Lightbox */}
      {selectedAdventure && (
        <AdventureModal 
          adventure={selectedAdventure} 
          onClose={() => setSelectedAdventure(null)} 
        />
      )}

      <Footer />
    </div>
  );
}