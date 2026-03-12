import { motion } from "framer-motion";

function MovieCard({ movie, onClick }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0 }
      }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={{
        scale: 1.05,
        rotateX: 4,
        rotateY: -4
      }}
      style={{ transformStyle: "preserve-3d" }}
      onClick={() => onClick(movie.imdbID)}
      className="group relative 
                 cursor-pointer
                 rounded-3xl 
                 overflow-hidden 
                 shadow-xl 
                 hover:shadow-[0_20px_50px_rgba(0,0,0,0.6)]
                 transition duration-500"
    >
      {/* Movie Poster */}
      <img
        src={
          movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/300x450"
        }
        alt={movie.Title}
        className="w-full h-[420px] object-cover 
                   transition duration-500 
                   group-hover:scale-110"
      />

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 
                      bg-gradient-to-t 
                      from-black via-black/40 to-transparent 
                      opacity-90" />

      {/* Glass Info Panel */}
      <div className="absolute bottom-0 w-full p-4
                      bg-white/5 backdrop-blur-lg
                      border-t border-white/10">

        <h2 className="text-lg font-semibold tracking-tight">
          {movie.Title}
        </h2>

        <p className="text-sm text-gray-300">
          {movie.Year}
        </p>
      </div>

      {/* Glow Border */}
      <div className="absolute inset-0 
                      rounded-3xl 
                      ring-1 ring-white/10 
                      group-hover:ring-white/40 
                      transition duration-500" />
    </motion.div>
  );
}

export default MovieCard;