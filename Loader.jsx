import { motion } from "framer-motion";

function Loader() {
  return (
    <div className="flex justify-center mt-10">
      <motion.div
        className="w-12 h-12 border-4 
                   border-white/30 
                   border-t-white 
                   rounded-full"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
      />
    </div>
  );
}

export default Loader;