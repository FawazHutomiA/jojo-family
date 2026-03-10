import { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar, MapPin, X } from 'lucide-react';

interface Adventure {
  id: number;
  title: string;
  location: string;
  date: string;
  image: string;
  images?: string[];
  category: 'mountain' | 'camping' | 'water' | 'forest';
  description: string;
}

interface AdventureModalProps {
  adventure: Adventure;
  onClose: () => void;
}

export function AdventureModal({ adventure, onClose }: AdventureModalProps) {
  const images = adventure.images || [adventure.image];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const goToPrevious = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div
      className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="max-w-6xl w-full" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-white hover:text-neutral-400 transition-colors z-10 bg-black/50 rounded-full"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Image Container with Navigation */}
        <div className="relative mb-6">
          <img
            src={images[currentImageIndex]}
            alt={`${adventure.title} - Image ${currentImageIndex + 1}`}
            className="w-full h-auto max-h-[70vh] object-contain rounded-lg"
          />

          {/* Navigation Arrows - Only show if multiple images */}
          {images.length > 1 && (
            <>
              <button
                onClick={goToPrevious}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/70 hover:bg-black/90 text-white rounded-full transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={goToNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/70 hover:bg-black/90 text-white rounded-full transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Image Counter */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-black/70 rounded-full text-white text-sm">
                {currentImageIndex + 1} / {images.length}
              </div>
            </>
          )}
        </div>

        {/* Thumbnail Strip - Only show if multiple images */}
        {images.length > 1 && (
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {images.map((img, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                  index === currentImageIndex
                    ? 'border-white scale-105'
                    : 'border-transparent opacity-50 hover:opacity-100'
                }`}
              >
                <img
                  src={img}
                  alt={`Thumbnail ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}

        {/* Adventure Details */}
        <div className="bg-neutral-900 rounded-lg p-6">
          <h3 className="text-3xl mb-3 text-white">{adventure.title}</h3>
          <p className="text-neutral-400 mb-4 leading-relaxed">{adventure.description}</p>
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
  );
}
