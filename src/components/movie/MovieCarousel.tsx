// src/components/MovieCarousel.tsx
"use client"
import { Movie } from 'lib/tmdb';
import MovieCard from '@/ui/MovieCard';

interface MovieCarouselProps {
  title: string;
  movies: Movie[];
}

export default function MovieCarousel({ title, movies }: MovieCarouselProps) {
  const handleMovieClick = (movie: Movie) => {
    console.log('Clicked movie:', movie.title);
    // TODO: Navigate to movie details page
  };

  if (!movies || movies.length === 0) {
    return null;
  }

  return (
    <section className="mb-8">
      <h2 className="text-2xl font-bold mb-4 px-4">
        {title}
      </h2>
      
      <div className="px-4">
        <div className="overflow-x-auto">
          <div className="flex gap-4 pb-4">
            {movies.map((movie) => (
              <div key={movie.id} className="flex-shrink-0 w-48">
                <MovieCard
                  movie={movie}
                  onClick={() => handleMovieClick(movie)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}