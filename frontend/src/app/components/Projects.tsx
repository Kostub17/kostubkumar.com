import { ExternalLink, Github } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { getProjectImage } from '../projectImages';

const categories = ['All', 'Software', 'ML/AI', 'Quantitative Research', 'Finance'] as const;
type ProjectCategory = (typeof categories)[number];

interface Project {
  title: string;
  description: string;
  image: string;
  github: string;
  demo: string;
  technologies: string[];
  highlights: string[];
  categories?: ProjectCategory[];
}

const projectCategories: Record<string, ProjectCategory[]> = {
  'Pairs Trading Algorithm': ['Quantitative Research', 'Finance'],
  'Semantic Contract Differentiation Tool': ['Software', 'ML/AI'],
  'Health Disease Detection System': ['ML/AI'],
  'Pricing Comodities Model': ['Quantitative Research', 'Finance'],
};

export default function Projects() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const apiUrl = (import.meta as any).env.VITE_API_URL;
    if (!apiUrl) {
      setError('API URL not configured');
      setLoading(false);
      return;
    }

    fetch(`${apiUrl}/projects`)
      .then(res => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then(data => {
        setProjects(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const getProjectCategories = (project: Project) =>
    project.categories?.length ? project.categories : projectCategories[project.title] ?? [];
  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter((project) => getProjectCategories(project).includes(activeCategory));

  return (
    <div className="portfolio-page max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-6xl mx-auto">
        <motion.h1
          className="text-4xl sm:text-5xl font-bold mb-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Projects
        </motion.h1>
        <motion.p
          className="text-lg text-neutral-400 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          A showcase of my recent work and side projects
        </motion.p>

        {!loading && !error && projects.length > 0 && (
          <div className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-[#ded7c9] py-4" aria-label="Filter projects by category">
            {categories.map((category) => {
              const count = category === 'All'
                ? projects.length
                : projects.filter((project) => getProjectCategories(project).includes(category)).length;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={activeCategory === category}
                  className={`relative py-2 text-sm transition-colors ${
                    activeCategory === category
                      ? 'font-semibold text-[#24231f]'
                      : 'text-[#777268] hover:text-[#24231f]'
                  }`}
                >
                  {category}
                  <span className={`ml-2 text-[11px] tabular-nums ${activeCategory === category ? 'text-[#b75f45]' : 'text-[#aaa294]'}`}>
                    {String(count).padStart(2, '0')}
                  </span>
                  {activeCategory === category && (
                    <motion.span
                      layoutId="project-filter-indicator"
                      className="absolute inset-x-0 -bottom-[17px] h-0.5 bg-[#b75f45]"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Stats section if needed
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {[
            { icon: Code, label: 'Languages', value: '12+' },
            { icon: Zap, label: 'Frameworks', value: '20+' },
            { icon: Trophy, label: 'Certifications', value: '8' },
            { icon: Target, label: 'Proficiency', value: '92%' },
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 text-center hover:border-neutral-700 transition-all"
              >
                <Icon className="text-neutral-400 mx-auto mb-2" size={24} />
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-xs text-neutral-400">{stat.label}</div>
              </div>
            );
          })}
        </motion.div>*/}

        <div className="grid md:grid-cols-2 gap-8">
          {loading ? (
            <div className="col-span-full text-center py-12">
              <div className="text-neutral-400">Loading projects...</div>
            </div>
          ) : error ? (
            <div className="col-span-full text-center py-12">
              <div className="text-red-400 mb-4">Error loading projects: {error}</div>
              <div className="text-neutral-400 text-sm">
                Make sure your backend is running and VITE_API_URL is configured in your .env file.
              </div>
            </div>
          ) : projects.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <div className="text-neutral-400">No projects found.</div>
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-[#ded7c9] bg-[#f8f5ef] px-6 py-12 text-center">
              <p className="font-medium text-[#45443f]">No projects in this category yet.</p>
              <button type="button" onClick={() => setActiveCategory('All')} className="mt-3 text-sm font-semibold text-[#b75f45] hover:text-[#8f452f]">
                Show all projects
              </button>
            </div>
          ) : (
            filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden hover:border-neutral-700 transition-all"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onHoverStart={() => setHoveredProject(index)}
                onHoverEnd={() => setHoveredProject(null)}
              >

              <div className="relative h-48 bg-neutral-800 overflow-hidden">
                <motion.img
                  src={getProjectImage(project.title, project.image)}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  animate={{ scale: hoveredProject === index ? 1.1 : 1 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
              </div>

              <div className="p-6 relative z-10">
                <h2 className="text-2xl font-semibold text-white mb-3 group-hover:text-gray-300 transition-colors">
                  {project.title}
                </h2>
                <div className="mb-3 flex flex-wrap gap-2">
                  {getProjectCategories(project).map((category) => (
                    <span key={category} className="rounded-full bg-[#eee8dc] px-3 py-1 text-[11px] font-medium text-[#8f513f]">
                      {category}
                    </span>
                  ))}
                </div>
                <p className="text-neutral-400 mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="mb-4">
                  <h3 className="font-semibold text-white mb-2 text-sm flex items-center gap-2">
                    <div className="w-1 h-3 bg-gradient-to-b from-white to-gray-300 rounded-full"></div>
                    Key Features:
                  </h3>
                  <ul className="space-y-1">
                    {project.highlights.map((highlight, i) => (
                      <motion.li
                        key={i}
                        className="text-neutral-400 text-sm flex items-start"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 + i * 0.05 }}
                      >
                        <span className="text-white mr-2">▸</span>
                        <span>{highlight}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-neutral-800 border border-neutral-700 text-neutral-300 rounded-full text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4 pt-4 border-t border-neutral-800">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-neutral-900 border border-neutral-800 rounded-lg text-neutral-400 hover:text-white hover:border-gray-600 transition-all"
                  >
                    <Github size={18} />
                    <span className="text-sm">Code</span>
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-gray-700 rounded-lg text-white hover:bg-gray-600 transition-all"
                    >
                      <ExternalLink size={18} />
                      <span className="text-sm">Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
