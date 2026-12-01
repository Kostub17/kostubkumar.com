import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="portfolio-page max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-screen">
      <motion.h1
        className="text-4xl sm:text-5xl font-bold mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Resume
      </motion.h1>

      <motion.p
        className="max-w-3xl text-neutral-400 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        View my resume below.
      </motion.p>

      <motion.div
        className="rounded-3xl border border-neutral-800 overflow-hidden bg-neutral-950 shadow-[0_18px_50px_rgba(56,48,38,.10)]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <iframe
          src="/resume.pdf"
          title="Resume"
          className="w-full min-h-[80vh]"
        />
      </motion.div>

      <div className="mt-6 text-sm text-neutral-400">
        <p>
          If the resume does not appear, download it here:{' '}
          <a href="/resume.pdf" className="text-white underline">
            Download Resume
          </a>
        </p>
      </div>
    </div>
  );
}
