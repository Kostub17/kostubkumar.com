import { Link } from 'react-router';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, ExternalLink, Github, Linkedin, Mail } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';

const interests = ['Finance', 'Data science', 'Fintech', 'Quantitative research'];
const skillGroups = [
  {
    title: 'Data & quantitative finance',
    skills: ['Python', 'SQL', 'Pandas', 'Yahoo Finance', 'Bloomberg Terminal', 'Quantitative research', 'Statistical analysis', 'Cointegration', 'OLS', 'Backtesting', 'Black–Scholes', 'Monte Carlo'],
  },
  {
    title: 'Machine learning & AI',
    skills: ['Machine learning', 'TensorFlow', 'Scikit-learn', 'Natural language processing', 'Cosine similarity', 'LLM analysis', 'OpenRouter API'],
  },
  {
    title: 'Software development',
    skills: ['React', 'TypeScript', 'JavaScript', 'HTML & CSS', 'Tailwind CSS', 'Next.js', 'Node.js', 'Express', 'NestJS', 'PostgreSQL', 'MongoDB', 'REST APIs', 'GraphQL', 'Streamlit'],
  },
  {
    title: 'Tools & platforms',
    skills: ['Git & GitHub', 'Docker', 'CI/CD', 'Jest', 'Webpack', 'VS Code', 'AWS', 'Vercel', 'Firebase', 'Netlify', 'Linux', 'Nginx'],
  },
];

interface Project {
  title: string;
  description: string;
  image: string;
  github: string;
  demo: string | null;
  technologies: string[];
  highlights: string[];
}

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeProject, setActiveProject] = useState(0);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [projectsError, setProjectsError] = useState<string | null>(null);

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL;
    if (!apiUrl) {
      setProjectsError('Project list is not configured right now.');
      setProjectsLoading(false);
      return;
    }

    const controller = new AbortController();
    fetch(`${apiUrl}/projects`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Could not load projects (HTTP ${response.status}).`);
        }
        return response.json() as Promise<Project[]>;
      })
      .then((data) => {
        if (!Array.isArray(data)) {
          throw new Error('The project list returned an unexpected response.');
        }
        setProjects(data);
        setProjectsLoading(false);
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        setProjectsError(error instanceof Error ? error.message : 'Could not load projects.');
        setProjectsLoading(false);
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (projects.length < 2) return;

    const interval = window.setInterval(() => {
      setActiveProject((current) => (current + 1) % projects.length);
    }, 6000);

    return () => window.clearInterval(interval);
  }, [projects.length]);

  const showProject = (index: number) => {
    setActiveProject((current) => (current + index + projects.length) % projects.length);
  };

  const project = projects[activeProject];

  return (
    <div className="overflow-hidden">
      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 py-8 lg:py-14">
        <div className="grid lg:grid-cols-[1.12fr_.88fr] gap-8 lg:gap-12 items-stretch">
          <motion.div
            className="min-h-[560px] lg:min-h-[640px] rounded-[32px] bg-[#ebe4d7] border border-[#ddd5c5] p-7 sm:p-10 lg:p-14 flex flex-col justify-between relative overflow-hidden"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-[#d5cbb8]" />
            <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full border border-[#d5cbb8]" />

            <div className="relative z-10 flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[.16em] text-[#777268]">
              <span className="h-2 w-2 rounded-full bg-[#b75f45] shadow-[0_0_0_5px_rgba(183,95,69,.10)]" />
              Northeastern University · Class of 2029
            </div>

            <div className="relative z-10 max-w-[760px] py-12">
              <motion.h1
                className="text-[54px] sm:text-[72px] lg:text-[88px] leading-[.91] tracking-[-.065em] font-semibold"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.12 }}
              >
                Hi, I'm<br />
                <span className="font-semibold tracking-[-.055em] text-[#b75f45]">Kostub Kumar</span>
              </motion.h1>
              <motion.p
                className="mt-8 max-w-[580px] text-[17px] sm:text-[19px] leading-relaxed text-[#656159]"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.24 }}
              >
                A Data Science and Finance student turning complex data into thoughtful products, research, and real-world decisions.
              </motion.p>
            </div>

            <motion.div
              className="relative z-10 flex flex-wrap items-center gap-3"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.34 }}
            >
              <Link to="/projects" className="h-13 px-5 pr-2 rounded-full bg-[#24231f] text-white flex items-center gap-5 text-[14px] font-semibold hover:bg-[#35342f] transition-colors">
                Explore my work
                <span className="h-9 w-9 rounded-full bg-[#f3efe7] text-[#24231f] flex items-center justify-center"><ArrowUpRight size={17} /></span>
              </Link>
              <Link to="/resume" className="h-13 px-5 rounded-full border border-[#cbc2b2] text-[14px] font-semibold flex items-center hover:bg-[#f8f5ef] transition-colors">View résumé</Link>
            </motion.div>
          </motion.div>

          <motion.div
            className="min-h-[560px] lg:min-h-[640px] rounded-[32px] overflow-hidden relative border border-[#ded7c9] bg-[#f8f5ef] flex flex-col"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            <div className="relative h-[260px] sm:h-[300px] shrink-0 overflow-hidden bg-[#ebe4d7]">
              {project && (
                <AnimatePresence mode="wait">
                  <motion.img
                    key={project.title}
                    src={project.image}
                    alt={`${project.title} project preview`}
                    className="absolute inset-0 h-full w-full object-cover"
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    onError={(event) => {
                      event.currentTarget.style.visibility = 'hidden';
                    }}
                  />
                </AnimatePresence>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#24231f]/65 via-transparent to-transparent pointer-events-none" />
              <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/35 bg-[#f8f5ef]/90 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[.13em] text-[#56534b] backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#b75f45]" />
                Featured work
              </div>
              {project && projects.length > 1 && (
                <div className="absolute right-5 top-5 rounded-full bg-[#24231f]/70 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                  {String(activeProject + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                </div>
              )}
            </div>

            <div className="flex flex-1 flex-col p-6 sm:p-7">
              {projectsLoading ? (
                <div className="flex flex-1 items-center text-sm text-[#777268]" role="status">Loading featured projects…</div>
              ) : projectsError ? (
                <div className="flex flex-1 flex-col justify-center">
                  <p className="text-[12px] uppercase tracking-[.16em] font-semibold text-[#b75f45] mb-3">Featured work</p>
                  <h2 className="text-2xl font-semibold tracking-[-.04em]">Projects are taking a moment.</h2>
                  <p className="mt-3 text-sm leading-6 text-[#777268]">{projectsError}</p>
                </div>
              ) : project ? (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={project.title}
                    className="flex flex-1 flex-col"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="text-[11px] uppercase tracking-[.16em] font-semibold text-[#b75f45] mb-2">Selected project</p>
                    <h2 className="text-[25px] sm:text-[28px] leading-tight font-semibold tracking-[-.045em]">{project.title}</h2>
                    <p className="mt-3 text-[14px] leading-6 text-[#777268] line-clamp-3">{project.description}</p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.technologies.slice(0, 3).map((technology) => (
                        <span key={technology} className="rounded-full border border-[#ded7c9] bg-[#f3efe7] px-3 py-1.5 text-[11px] text-[#656159]">{technology}</span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="rounded-full border border-[#ded7c9] bg-[#f3efe7] px-3 py-1.5 text-[11px] text-[#656159]">+{project.technologies.length - 3}</span>
                      )}
                    </div>

                    <div className="mt-auto pt-5 flex items-center justify-between gap-3">
                      <div className="flex gap-2">
                        {project.github && (
                          <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center gap-2 rounded-full border border-[#d4cdbc] px-4 text-[12px] font-semibold text-[#45443f] hover:bg-[#eee8dc] transition-colors">
                            <Github size={15} /> Code
                          </a>
                        )}
                        {project.demo && (
                          <a href={project.demo} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center gap-2 rounded-full bg-[#b75f45] px-4 text-[12px] font-semibold text-white hover:bg-[#a95138] transition-colors">
                            Live demo <ExternalLink size={14} />
                          </a>
                        )}
                      </div>
                      {projects.length > 1 && (
                        <div className="flex items-center gap-1.5">
                          <button type="button" onClick={() => showProject(-1)} aria-label="Previous featured project" className="h-9 w-9 rounded-full border border-[#d4cdbc] flex items-center justify-center text-[#45443f] hover:bg-[#eee8dc] transition-colors"><ChevronLeft size={17} /></button>
                          <button type="button" onClick={() => showProject(1)} aria-label="Next featured project" className="h-9 w-9 rounded-full border border-[#d4cdbc] flex items-center justify-center text-[#45443f] hover:bg-[#eee8dc] transition-colors"><ChevronRight size={17} /></button>
                        </div>
                      )}
                    </div>
                    {projects.length > 1 && (
                      <div className="mt-4 flex gap-1.5" aria-label="Choose featured project">
                        {projects.map((item, index) => (
                          <button
                            key={item.title}
                            type="button"
                            onClick={() => setActiveProject(index)}
                            aria-label={`Show ${item.title}`}
                            aria-current={index === activeProject ? 'true' : undefined}
                            className={`h-1.5 rounded-full transition-all ${index === activeProject ? 'w-7 bg-[#b75f45]' : 'w-1.5 bg-[#d4cdbc] hover:bg-[#b9af9f]'}`}
                          />
                        ))}
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              ) : (
                <div className="flex flex-1 flex-col justify-center">
                  <p className="text-sm text-[#777268]">No featured projects available yet.</p>
                </div>
              )}
              <Link to="/projects" className="mt-4 inline-flex items-center gap-2 text-[12px] font-semibold text-[#656159] hover:text-[#b75f45] transition-colors">
                View all projects <ArrowRight size={14} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-[.7fr_1.3fr] gap-10 lg:gap-16">
          <div>
            <p className="text-[12px] uppercase tracking-[.18em] font-semibold text-[#b75f45] mb-5">01 · About</p>
            <h2 className="text-[38px] sm:text-[52px] leading-[1] tracking-[-.045em] font-semibold">A little<br />about me.</h2>
          </div>
          <div>
            <p className="text-[24px] sm:text-[32px] leading-[1.35] tracking-[-.025em] text-[#45443f]">
              I'm driven by the places where <span className="font-serif italic text-[#b75f45]">people, technology, and markets</span> meet. My work spans fintech, machine learning, and full-stack development.
            </p>
            <p className="mt-8 max-w-[760px] text-[16px] leading-7 text-[#777268]">
              Away from the screen, you'll find me on a tennis court or basketball court, in the gym, playing guitar, or helping build community through UTSAV at Northeastern.
            </p>
            <div className="mt-9 flex flex-wrap gap-2">
              {interests.map((item) => <span key={item} className="rounded-full border border-[#d4cdbc] px-4 py-2 text-[13px] text-[#656159]">{item}</span>)}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#dad4c7]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-[12px] uppercase tracking-[.18em] font-semibold text-[#b75f45] mb-5">02 · Toolkit</p>
              <h2 className="text-[38px] sm:text-[52px] leading-none tracking-[-.045em] font-semibold">A broad toolkit,<br className="hidden sm:block" /> built by doing.</h2>
            </div>
            <Link to="/experience" className="group flex items-center gap-2 text-[14px] font-semibold">More about my experience <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></Link>
          </div>
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {skillGroups.map((group, index) => (
              <motion.div
                key={group.title}
                className="rounded-[24px] border border-[#d4cdbc] bg-[#f8f5ef] p-5 sm:p-6"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="flex items-start justify-between gap-3 mb-5">
                  <h3 className="text-[15px] leading-snug font-semibold tracking-[-.02em]">{group.title}</h3>
                  <span className="text-[11px] tabular-nums text-[#aaa294]">{String(group.skills.length).padStart(2, '0')}</span>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill} className="rounded-lg border border-[#e1dbd0] bg-[#f3efe7] px-2.5 py-1.5 text-[12px] leading-tight text-[#656159]">
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
          <p className="mt-5 text-[12px] text-[#8a8377]">Tools and methods used across coursework, projects, and research.</p>
        </div>
      </section>

      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="rounded-[32px] bg-[#24231f] text-[#f8f5ef] p-7 sm:p-10 lg:p-14 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div>
            <p className="text-[12px] uppercase tracking-[.18em] text-[#cfc7b8] mb-5">03 · Contact</p>
            <h2 className="max-w-[760px] text-[42px] sm:text-[64px] leading-[.98] tracking-[-.055em] font-semibold">Have a project or<br />idea in mind?</h2>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href="mailto:kostubk@gmail.com" className="h-13 px-5 rounded-full bg-[#b75f45] flex items-center gap-3 text-[14px] font-semibold"><Mail size={17} /> Send an email</a>
            <a href="https://linkedin.com/in/kostub-kumar" target="_blank" rel="noreferrer" className="h-13 px-5 rounded-full border border-white/20 flex items-center gap-3 text-[14px] font-semibold"><Linkedin size={17} /> LinkedIn</a>
            <a href="https://github.com/Kostub17" target="_blank" rel="noreferrer" className="h-13 w-13 rounded-full border border-white/20 flex items-center justify-center" aria-label="GitHub"><Github size={18} /></a>
          </div>
        </div>
      </section>
    </div>
  );
}
