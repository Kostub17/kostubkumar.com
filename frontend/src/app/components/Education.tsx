import { Award, BookOpen, GraduationCap, Medal, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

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

export default function Education() {
  return (
    <div className="portfolio-page">
      <div className="mx-auto max-w-[1380px] px-5 py-10 sm:px-8 sm:py-14">
        <motion.header
          className="relative mb-16 overflow-hidden rounded-[32px] border border-[#ddd5c5] bg-[#ebe4d7] px-7 py-10 sm:px-12 sm:py-14"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="absolute -right-12 -top-32 h-72 w-72 rounded-full border border-[#d5cbb8]" />
          <div className="absolute -right-2 -top-20 h-52 w-52 rounded-full border border-[#d5cbb8]" />
          <div className="relative max-w-3xl">
            <p className="mb-5 text-[11px] font-semibold uppercase tracking-[.2em] text-[#b75f45]">Learning, always</p>
            <h1 className="text-[48px] font-semibold leading-[.98] tracking-[-.06em] text-[#24231f] sm:text-[70px]">Education<span className="text-[#b75f45]">.</span></h1>
            <p className="mt-5 max-w-2xl text-[16px] leading-7 text-[#656159] sm:text-[18px]">
              Academic foundations, curious detours, and the ideas I keep building on.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-[12px] font-medium text-[#777268]">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d4cdbc] bg-[#f3efe7]/70 px-4 py-2"><GraduationCap size={14} /> Data Science & Finance</span>
              <span className="rounded-full border border-[#d4cdbc] bg-[#f3efe7]/70 px-4 py-2">Class of 2029</span>
            </div>
          </div>
        </motion.header>

        <section className="mb-16">
          <div className="mb-7">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[.18em] text-[#b75f45]">01 · Academic journey</p>
            <h2 className="text-[30px] font-semibold tracking-[-.045em] text-[#24231f] sm:text-[38px]">Degrees & foundations</h2>
          </div>

          <div className="grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
            {education.map((item, index) => (
              <motion.article
                key={item.institution}
                className={`relative overflow-hidden rounded-[28px] border p-6 sm:p-8 ${
                  index === 0
                    ? 'border-[#d5cbb8] bg-[#e9e1d3] lg:row-span-1'
                    : 'border-[#ded7c9] bg-[#f8f5ef]'
                }`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
              >
                {index === 0 && <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border border-[#d5cbb8]" />}
                <div className="relative">
                  <div className="mb-8 flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-[16px] bg-[#f3efe7] text-[#9c583f]">
                      {index === 0 ? <GraduationCap size={22} /> : <Medal size={21} />}
                    </span>
                    <span className="rounded-full border border-[#d4cdbc] px-3 py-1.5 text-[11px] font-medium text-[#777268]">{item.period}</span>
                  </div>

                  <p className="text-[11px] font-semibold uppercase tracking-[.14em] text-[#9a6a55]">{item.degree}</p>
                  <h3 className="mt-2 text-[25px] font-semibold leading-tight tracking-[-.045em] text-[#24231f] sm:text-[29px]">{item.institution}</h3>
                  <div className="mt-5 flex items-center gap-3">
                    <div className="rounded-[14px] bg-[#24231f] px-4 py-2.5 text-[#f8f5ef]">
                      <span className="block text-[9px] uppercase tracking-[.15em] text-[#cfc7b8]">GPA</span>
                      <span className="text-[17px] font-semibold">{item.gpa}</span>
                    </div>
                    <p className="max-w-[260px] text-[13px] leading-5 text-[#656159]">{item.description}</p>
                  </div>

                  <div className="mt-7 border-t border-[#d5cbb8] pt-5">
                    <h4 className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[.13em] text-[#777268]">
                      <BookOpen size={14} className="text-[#b75f45]" /> Coursework
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {item.coursework.map((course) => (
                        <span key={course} className="rounded-lg border border-[#d8d0c2] bg-[#f8f5ef]/70 px-3 py-1.5 text-[12px] text-[#56534b]">{course}</span>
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
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[.18em] text-[#b75f45]">02 · Beyond the classroom</p>
            <h2 className="text-[30px] font-semibold tracking-[-.045em] text-[#24231f] sm:text-[38px]">Programs & pursuits</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {otherEducation.map((item, index) => (
              <motion.article
                key={item.program}
                className="group rounded-[24px] border border-[#ded7c9] bg-[#f8f5ef] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c9b9a5] hover:shadow-[0_16px_36px_rgba(56,48,38,.07)]"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.4, delay: (index % 3) * 0.07 }}
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-[#ebe4d7] text-[#9c583f]"><Sparkles size={17} /></span>
                  <span className="text-[11px] font-medium text-[#9a9386]">{item.period}</span>
                </div>
                <p className="text-[11px] font-semibold uppercase tracking-[.14em] text-[#9a6a55]">{item.institution}</p>
                <h3 className="mt-1.5 text-[19px] font-semibold leading-snug tracking-[-.03em] text-[#24231f]">{item.program}</h3>
                <p className="mt-3 text-[13px] leading-5 text-[#777268]">{item.description}</p>
                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#e7e1d7] pt-4">
                  {item.skills.map((skill) => (
                    <span key={skill} className="rounded-md bg-[#f3efe7] px-2.5 py-1 text-[11px] text-[#656159]">{skill}</span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-7">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[.18em] text-[#b75f45]">03 · Continued learning</p>
            <h2 className="text-[30px] font-semibold tracking-[-.045em] text-[#24231f] sm:text-[38px]">Certifications</h2>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {certifications.map((certification, index) => (
              <motion.article
                key={certification.name}
                className="flex items-center gap-4 rounded-[20px] border border-[#ded7c9] bg-[#f8f5ef] p-5 transition-colors hover:border-[#c9b9a5]"
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ duration: 0.35, delay: (index % 2) * 0.07 }}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-[#ebe4d7] text-[#9c583f]"><Award size={19} /></span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-[14px] font-semibold leading-snug text-[#24231f]">{certification.name}</h3>
                  <p className="mt-1 text-[12px] text-[#777268]">{certification.issuer}</p>
                </div>
                <span className="shrink-0 text-[11px] font-medium text-[#9a9386]">{certification.year}</span>
              </motion.article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
