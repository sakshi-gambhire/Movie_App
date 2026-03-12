import { motion } from "framer-motion";

function MovieModal({ movie, onClose }) {
  if (!movie) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center 
                    bg-black/80 z-50">

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="bg-white/10 backdrop-blur-xl 
                   rounded-3xl p-8 
                   max-w-4xl w-full 
                   text-white shadow-2xl">

        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-white text-xl">
          ✕
        </button>

        <div className="flex gap-8">

          <img
            src={movie.Poster}
            alt={movie.Title}
            className="w-72 rounded-xl"
          />

          <div>
            <h2 className="text-3xl font-bold mb-4">
              {movie.Title}
            </h2>

            <p className="mb-2 text-gray-300">
              <strong>Year:</strong> {movie.Year}
            </p>

            <p className="mb-2 text-gray-300">
              <strong>Genre:</strong> {movie.Genre}
            </p>

            <p className="mt-4 text-gray-200">
              {movie.Plot}
            </p>
          </div>

        </div>
      </motion.div>
    </div>
  );
}

export default MovieModal;