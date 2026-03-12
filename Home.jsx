import { useState } from "react";
import { motion } from "framer-motion";
import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";
import Loader from "../components/Loader";
import MovieModal from "../components/MovieModal";
import bgImage from "../assets/M1.avif";

const API_KEY = "c236711e";

function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);

  const searchMovies = async (title) => {
    if (!title) return;

    setLoading(true);
    setError("");

    const response = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&s=${title}`
    );

    const data = await response.json();

    if (data.Response === "True") {
      setMovies(data.Search);
    } else {
      setMovies([]);
      setError("No movies found");
    }

    setLoading(false);
  };

  const fetchMovieDetails = async (id) => {
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`
    );

    const data = await response.json();
    setSelectedMovie(data);
  };

  return (
    <div
      className="min-h-screen w-full bg-cover bg-center relative"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Dark Cinematic Overlay */}
<div className="absolute inset-0 bg-black/70"></div>

{/* Floating Blur Lights */}
<div className="absolute top-[-150px] left-[-150px] 
                w-[400px] h-[400px] 
                bg-purple-600/30 
                rounded-full blur-3xl 
                animate-pulse"></div>

<div className="absolute bottom-[-150px] right-[-150px] 
                w-[400px] h-[400px] 
                bg-pink-600/30 
                rounded-full blur-3xl 
                animate-pulse"></div>
      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 text-white">

        {/* Animated Title */}
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl font-semibold tracking-tight mb-6 text-center"
        >
          Movie Explorer
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-gray-300 mb-10 text-center max-w-lg"
        >
          Discover movies with a cinematic experience.
        </motion.p>

        <SearchBar onSearch={searchMovies} />

        {/* Results Section */}
        <div className="mt-16 w-full">

          {loading && <Loader />}

          {error && (
            <p className="text-red-400 text-center text-lg">
              {error}
            </p>
          )}

      <motion.div
  initial="hidden"
  animate="visible"
  variants={{
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }}
  className="grid gap-10 
             sm:grid-cols-2 
             md:grid-cols-3 
             lg:grid-cols-4 
             xl:grid-cols-5 
             mt-10"
>
  {movies.map((movie) => (
    <MovieCard
      key={movie.imdbID}
      movie={movie}
      onClick={fetchMovieDetails}
    />
  ))}
</motion.div>
        </div>

        {selectedMovie && (
          <MovieModal
            movie={selectedMovie}
            onClose={() => setSelectedMovie(null)}
          />
        )}

      </div>
    </div>
  );
}

export default Home;