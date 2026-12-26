import { motion } from 'motion/react';
import PageHeader from './PageHeader';

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-screen">
      <PageHeader title="Resume" subtitle="View my resume below." />

      <motion.div
        className="rounded-3xl border border-white/10 overflow-hidden bg-[#2a2823] shadow-[0_24px_60px_rgba(0,0,0,.35)]"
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

      <div className="mt-6 text-sm text-[#a59e90]">
        <p>
          If the resume does not appear, download it here:{' '}
          <a href="/resume.pdf" className="font-medium text-[#d4805f] underline underline-offset-4 hover:text-[#e39a7b]">
            Download Resume
          </a>
        </p>
      </div>
    </div>
  );
}
