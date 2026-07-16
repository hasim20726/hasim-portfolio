import { motion } from "framer-motion";
import Container from "../components/Container";

function Hero() {
  return (
    <section
    
      id="home"
      className="flex min-h-screen items-center justify-center"
    >
      <Container>
        <div className="absolute left-20 top-20 h-72 w-72 rounded-full bg-indigo-500/20 blur-[120px]"></div>

        <div className="absolute right-20 bottom-20 h-72 w-72 rounded-full bg-cyan-500/20 blur-[120px]"></div>
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <p className="mb-4 text-indigo-400">
            👋 Hello, I'm
          </p>

          <h1 className="text-6xl font-bold">
            Hasim Khan
          </h1>

          <h2 className="mt-4 text-2xl text-slate-300">
            Frontend Developer & React Enthusiast
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-slate-400">
            I build modern, responsive and interactive web applications
            with React and JavaScript.
          </p>

          <div className="mt-10 flex justify-center gap-5">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-xl bg-indigo-500 px-7 py-3"
            >
              View Projects
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-xl border border-white/20 px-7 py-3"
            >
              Download Resume
            </motion.button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

export default Hero;