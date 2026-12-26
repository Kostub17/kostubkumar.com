import { Award, BookOpen, GraduationCap, Medal, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import PageHeader, { HeaderChip } from './PageHeader';

const education = [
  {
    degree: 'Bachelor of Science in Data Science and Finance',
    institution: 'Northeastern University',
    period: '2025 - 2029',
    gpa: '3.85/4.0',
    description: "Dean's List, Finnovate Third Place Winner",
    coursework: [
      'Advanced Programming with Data',
      'Discrete Structures',
      'Financial Management',
      'Business Statistics',
    ],
  },
  {
    degree: 'High School Education',
    institution: 'Garnet Valley High School',
    period: '2021 - 2025',
    gpa: '3.81/4.0',
    description: 'National Honors Society, Varisty Tennis, Programming Club President',
    coursework: [
      'AP Computer Science A',
      'AP Computer Science Principles',
      'AP Calculus BC',
      'Business Finance',
    ],
  },
];

const otherEducation = [
  {
    institution: 'Goldman Sachs',
    program: 'Goldman Sachs Possibilities Series',
    period: 'Summer 2026',
    description: 'Networking and skill-building program for aspiring finance professionals',
    skills: ['Networking with industry leaders', 'Finance Career Insights'],
  },
  {
    institution: 'Trinity College',
    program: 'Trinity College, London',
    period: 'Nov 2019 - May 2025',
    description: 'Passed grades 1-6 in acoustic guitar with distinction.',
    skills: ['Acoustic Guitar', 'Music Theory'],
  },
  {
    institution: 'Harvard University',
    program: 'Harvard Secondary School Program',
    period: 'Summer 2024',
    description: 'Course: Robotics, Autonomous Vehicles, Drones, and Artificial Intelligence',
    skills: ['Robotics Fundamentals', 'Image Recognition with AI', 'Technical Problem Solving'],
  },
  {
    institution: 'Codeyoung',
    program: 'Codeyoung Learning Platform',
    period: 'Sept 2023 - Oct 2024',
    description: 'Learning Advanced Programming Concepts and Data Structures in Python and Machine Learning',
    skills: ['Python', 'Machine Learning', 'SKLearn', 'Projects'],
  },
  {
    institution: 'Drexel University',
    program: 'Drexel University Business Camp',
    period: 'Summer 2024',
    description: 'Summer Program at Drexel University focused on Business and Entrepreneurship with < 20% acceptance rate, placed runner up in their pitch competition',
    skills: ['Business Strategy', 'Case Studies', 'Public Speaking', 'Career Development'],
  },
];

const certifications = [
  { name: 'Akuna Options 101', issuer: 'Akuna Capital', year: 'Jan 2026' },
  { name: 'Generative AI Leader', issuer: 'Coursera', year: 'Feb 2026' },
  { name: 'Citi Markets Quantitative Analyst (MQA) Job Stimulation', issuer: 'Forage', year: 'Feb 2026' },
  { name: 'Introduction to Large Language Models', issuer: 'Google', year: 'Dec 2025' },
  { name: 'Acoustic Guitar Grade 6 with Distinction', issuer: 'Trinity College', year: 'Jan 2022' },
];

const skillGroups = [
  {
    title: 'Data',
    skills: ['Python', 'SQL', 'Pandas', 'Numpy', 'Data Visualization', 'Matplotlib', 'Seaborn', 'Excel', 'Financial Modeling', 'Yahoo Finance', 'Bloomberg Terminal', 'Statistical analysis', 'Stock Backtesting'],
  },
  {
    title: 'Machine learning & AI',
    skills: ['PyTorch', 'Scikit-learn', 'LLM analysis', 'Natural language processing (NLP)', 'Cosine similarity', 'Text Embeddings', 'OpenRouter API', 'RAG Pipelines'],
  },
  {
    title: 'Software development',
    skills: ['TypeScript', 'JavaScript', 'HTML & CSS', 'Tailwind CSS', 'React', 'Next.js', 'NestJS', 'Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'REST APIs', 'GraphQL', 'Streamlit'],
  },
  {
    title: 'Tools & platforms',
    skills: ['Git & GitHub', 'Docker', 'CI/CD', 'VS Code', 'Vercel', 'Railway', 'Postman', 'Power BI'],
  },
];

export default function Education() {
  return (
    <div>
      <div className="mx-auto max-w-[1380px] px-5 py-10 sm:px-8 sm:py-14">
        <PageHeader
          title="Education"
          subtitle="Academic foundations, curious detours, and the ideas I keep building on."
        >
          <HeaderChip><GraduationCap size={14} /> Data Science & Finance</HeaderChip>
          <HeaderChip>Class of 2029</HeaderChip>
        </PageHeader>

        <section className="mb-16">
          <div className="mb-7">
            <h2 className="text-[30px] font-semibold tracking-[-.045em] text-[#f3efe7] sm:text-[38px]">Degrees & foundations</h2>
          </div>

          <div className="grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
            {education.map((item, index) => (
              <motion.article
                key={item.institution}
                className={`relative overflow-hidden rounded-[28px] border p-6 sm:p-8 ${
                  index === 0
                    ? 'border-[#d4805f]/30 bg-[#2e2b25] lg:row-span-1'
                    : 'border-white/10 bg-[#2a2823]'
                }`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
              >
                {index === 0 && (
                  <>
                    <div aria-hidden="true" className="absolute -right-16 -top-16 h-52 w-52 rounded-full border border-[#d4805f]/20" />
                    <div aria-hidden="true" className="absolute -right-6 -top-6 h-28 w-28 rounded-full border border-[#d4805f]/20" />
                  </>
                )}
                <div className="relative">
                  <div className="mb-8 flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-[16px] bg-white/5 text-[#d4805f]">
                      {index === 0 ? <GraduationCap size={22} /> : <Medal size={21} />}
                    </span>
                    <span className="rounded-full border border-white/10 px-3 py-1.5 text-[11px] font-medium text-[#a59e90]">{item.period}</span>
                  </div>

                  <p className="text-[11px] font-semibold uppercase tracking-[.14em] text-[#d4805f]">{item.degree}</p>
                  <h3 className="mt-2 text-[25px] font-semibold leading-tight tracking-[-.045em] text-[#f3efe7] sm:text-[29px]">{item.institution}</h3>
                  <div className="mt-5 flex items-center gap-3">
                    <div className="rounded-[14px] bg-[#f3efe7] px-4 py-2.5 text-[#24231f] shadow-[0_0_30px_rgba(243,239,231,.08)]">
                      <span className="block text-[9px] uppercase tracking-[.15em] text-[#777268]">GPA</span>
                      <span className="text-[17px] font-semibold">{item.gpa}</span>
                    </div>
                    <p className="max-w-[260px] text-[13px] leading-5 text-[#bdb5a6]">{item.description}</p>
                  </div>

                  <div className="mt-7 border-t border-white/10 pt-5">
                    <h4 className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[.13em] text-[#a59e90]">
                      <BookOpen size={14} className="text-[#d4805f]" /> Coursework
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {item.coursework.map((course) => (
                        <span key={course} className="rounded-lg border border-white/10 bg-white/[.04] px-3 py-1.5 text-[12px] text-[#cfc7b8]">{course}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <div className="mb-7">
            <h2 className="text-[30px] font-semibold tracking-[-.045em] text-[#f3efe7] sm:text-[38px]">Programs & pursuits</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {otherEducation.map((item, index) => (
              <motion.article
                key={item.program}
                className="group rounded-[24px] border border-white/10 bg-[#2a2823] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#d4805f]/40 hover:shadow-[0_16px_36px_rgba(0,0,0,.3)]"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.4, delay: (index % 3) * 0.07 }}
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-white/5 text-[#d4805f]"><Sparkles size={17} /></span>
                  <span className="text-[11px] font-medium text-[#8a8377]">{item.period}</span>
                </div>
                <p className="text-[11px] font-semibold uppercase tracking-[.14em] text-[#d4805f]">{item.institution}</p>
                <h3 className="mt-1.5 text-[19px] font-semibold leading-snug tracking-[-.03em] text-[#f3efe7]">{item.program}</h3>
                <p className="mt-3 text-[13px] leading-5 text-[#a59e90]">{item.description}</p>
                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                  {item.skills.map((skill) => (
                    <span key={skill} className="rounded-md bg-white/5 px-2.5 py-1 text-[11px] text-[#cfc7b8]">{skill}</span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <div className="mb-7">
            <h2 className="text-[30px] font-semibold tracking-[-.045em] text-[#f3efe7] sm:text-[38px]">Certifications</h2>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {certifications.map((certification, index) => (
              <motion.article
                key={certification.name}
                className="flex items-center gap-4 rounded-[20px] border border-white/10 bg-[#2a2823] p-5 transition-colors hover:border-[#d4805f]/40"
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ duration: 0.35, delay: (index % 2) * 0.07 }}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-white/5 text-[#d4805f]"><Award size={19} /></span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-[14px] font-semibold leading-snug text-[#f3efe7]">{certification.name}</h3>
                  <p className="mt-1 text-[12px] text-[#a59e90]">{certification.issuer}</p>
                </div>
                <span className="shrink-0 text-[11px] font-medium text-[#8a8377]">{certification.year}</span>
              </motion.article>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-7">
            <h2 className="text-[30px] font-semibold tracking-[-.045em] text-[#f3efe7] sm:text-[38px]">Skills</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {skillGroups.map((group, index) => (
              <motion.article
                key={group.title}
                className="rounded-[24px] border border-white/10 bg-[#2a2823] p-5 transition-colors hover:border-[#d4805f]/40 sm:p-6"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
              >
                <div className="mb-5 flex items-start justify-between gap-3">
                  <h3 className="text-[15px] font-semibold leading-snug tracking-[-.02em] text-[#f3efe7]">{group.title}</h3>
                  <span className="text-[11px] tabular-nums text-[#8a8377]">{String(group.skills.length).padStart(2, '0')}</span>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill} className="rounded-lg border border-white/10 bg-white/[.04] px-2.5 py-1.5 text-[12px] leading-tight text-[#cfc7b8]">
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
          <p className="mt-5 text-[12px] text-[#8a8377]">Tools and methods used across coursework, projects, and research.</p>
        </section>
      </div>
    </div>
  );
}
