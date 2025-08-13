// src/components/MovieHero.tsx
import { Movie } from 'lib/tmdb';
import { Play, Star } from 'lucide-react';

interface MovieHeroProps {
  movie: Movie;
}

export default function MovieHero({ movie }: MovieHeroProps) {
  const backdropUrl = movie.backdrop_path 
    ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`
    : `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

  return (
    <div className="relative h-[70vh] flex items-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${backdropUrl})` }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50" />
      
      {/* Content */}
      <div className="relative container mx-auto px-4 text-white">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            {movie.title}
          </h1>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-1">
              <Star className="w-5 h-5 text-yellow-400 fill-current" />
              <span className="text-lg">{movie.vote_average.toFixed(1)}</span>
            </div>
            <span className="text-gray-300">
              {new Date(movie.release_date).getFullYear()}
            </span>
          </div>
          
          <p className="text-lg text-gray-200 mb-8 line-clamp-3">
            {movie.overview}
          </p>
          
          <div className="flex gap-4">
            <button className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors">
              <Play className="w-5 h-5" />
              Watch Trailer
            </button>
            
            <button className="border border-white text-white px-6 py-3 rounded-lg hover:bg-white/10 transition-colors">
              Add to Favorites
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}