// src/app/page.tsx
import { tmdbApi } from 'lib/tmdb';
import MovieHero from '@/movie/MovieHero';
import MovieCarousel from '@/movie/MovieCarousel';

async function getHomePageData() {
  try {
    const [trending, popular, topRated, comedy, action] = await Promise.all([
      tmdbApi.getTrendingMovies(),
      tmdbApi.getPopularMovies(),
      tmdbApi.getTopRatedMovies(),
      tmdbApi.getMoviesByGenre(35), // Comedy
      tmdbApi.getMoviesByGenre(28), // Action
    ]);

    return {
      trending: trending.slice(0, 12),
      popular: popular.slice(0, 12),
      topRated: topRated.slice(0, 12),
      comedy: comedy.slice(0, 12),
      action: action.slice(0, 12),
    };
  } catch (error) {
    console.error('Error fetching homepage data:', error);
    return {
      trending: [],
      popular: [],
      topRated: [],
      comedy: [],
      action: [],
    };
  }
}

export default async function HomePage() {
  const movieData = await getHomePageData();
  
  // Use first trending movie for hero, fallback to empty movie
  const featuredMovie = movieData.trending[0] || {
    id: 0,
    title: 'Welcome to MovieSpace',
    overview: 'Discover your next favorite movie',
    backdrop_path: '',
    poster_path: '',
    release_date: '2024-01-01',
    vote_average: 0,
  };

  return (
    <main className="min-h-screen bg-[#25222] text-white">
      {/* Hero Section */}
      <MovieHero movie={featuredMovie} />
      
      {/* Movie Carousels */}
      <div className="py-8">
        <MovieCarousel 
          title="🔥 Trending This Week" 
          movies={movieData.trending} 
        />
        
        <MovieCarousel 
          title="⭐ Popular Movies" 
          movies={movieData.popular} 
        />
        
        <MovieCarousel 
          title="🏆 Top Rated" 
          movies={movieData.topRated} 
        />
        
        <MovieCarousel 
          title="😂 Comedy Favorites" 
          movies={movieData.comedy} 
        />
        
        <MovieCarousel 
          title="💥 Action Packed" 
          movies={movieData.action} 
        />
      </div>
    </main>
  );
}