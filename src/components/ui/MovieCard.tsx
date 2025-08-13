// Todo: Inidividual movie in grids

import { Movie } from 'lib/tmdb';

interface MovieCardProps {
  movie: Movie;
  onClick?: () => void;
}

export default function MovieCard({ movie, onClick }: MovieCardProps) {
  const imageUrl = movie.poster_path 
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : '/placeholder-movie.png';

  return (
    <div 
      className="bg-gray-900 rounded-lg overflow-hidden hover:bg-gray-800 transition-colors cursor-pointer group"
      onClick={onClick}
    >
      {/* Movie Poster */}
      <div className="relative">
        <img
          src={imageUrl}
          alt={movie.title}
          className="w-full h-64 md:h-72 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Rating Badge */}
        <div className="absolute top-2 right-2 bg-black/70 rounded-full px-2 py-1 flex items-center gap-1">
          <span className="text-xs font-medium">{movie.vote_average.toFixed(1)}</span>
        </div>
      </div>

      {/* Movie Info */}
      <div className="p-3">
        <h3 className="font-medium text-sm leading-tight mb-1 line-clamp-2">
          {movie.title}
        </h3>
        <p className="text-xs text-gray-400">
          {movie.release_date ? new Date(movie.release_date).getFullYear() : 'TBA'}
        </p>
      </div>
    </div>
  );
}