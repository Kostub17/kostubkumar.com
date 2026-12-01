import { Briefcase, Calendar, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

const workExperiences = [
  {
    title: 'Incoming Data Science Co-op',
    company: 'TJX Companies Inc.',
    period: 'Jan 2027 - May 2027',
    description: '',
    achievements: [
      
    ],
  },
  {
    title: 'Teaching Assistant',
    company: 'Khoury College of Computer Science',
    period: 'Aug 2026 - Dec 2026',
    description: 'Responsible for 25+ students progress/grades and understanding of topics like Github, Git, etc.',
    achievements: [
      'Support 25+ students in CS1200 by holding weekly office hours and explaining concepts like Github, basic System Design, etc.',
      'Grade assignments for 25+ students, giving detailed feedback on their work and aiding students with various technical questions.',
    ],
  },
  {
    title: 'Guitar Teacher',
    company: 'Glen Mills Music and Arts Center',
    period: 'Feb 2024 - Jul 2024',
    description: 'Taught guitar to young students of 7-12 years old and all skill levels, developing personalized lesson plans to help them achieve their musical goals using Trinity College Curriculum.',
    achievements: [
      'Helped 10+ students improve their guitar skills and pass Trinity College exams',
      'Created engaging lesson plans that catered to different learning styles',
    ],
  },
];

const campusExperiences = [
  {
    title: 'Software Development Engineer',
    company: 'Sandbox',
    period: 'Jul 2026 - Present',
    description: 'Working on Sandcastle, a personal software for sandbox which brings all their resources and tools into one place.',
    achievements: [
      'Building Sandcastle, a full-stack platform deployed on Vercel that combines Sandbox\’s scattered tools and creates one unified hub.',
      'Designed relational database schemas using PostgreSQL defining relationships and constraints for club teams and members data.',
      'Developing REST API endpoints with Next.js and TypeScript to handle create, read, and update operations in Supabase database.',
    ],
  },
  {
    title: 'Director of Finnovate',
    company: 'Disrupt - The Fintech Initiative at Northeastern University',
    period: 'Aug 2026 - Present',
    description: 'Hosting a Fintech Startup Competition with over $2K prizes and 80+ students, 20+ teams competing.',
    achievements: [
      'Directed a Fintech Startup Competition with a $2000+ prize pool, leading and coordinating over 20 competing teams.',
      'Managed competition logistics and judging criteria to ensure a fair, high-quality experience for 80+ students.',
      'Served as a point of communication between Disrupt leadership, professional experienced judges, and competing teams.',
    ],
  },
  {
    title: 'Quant Analyst',
    company: 'Disrupt - The Fintech Initiative at Northeastern University',
    period: 'Jan 2026 - Jul 2026',
    description: 'Conduct quantitative research and analysis to develop trading strategies using Bloomberg Terminal data, Python, and machine learning techniques.',
    achievements: [
      'Developed a pairs trading algorithm that compared XOM and gold stocks',
      'Developed a Black-Scholes option pricing model to price coffee commodities.',
    ],
  },
  {
    title: 'Research Associate',
    company: 'Blockchain Club at Northeastern University',
    period: 'Jan 2025 - Jun 2026',
    description: 'Researched and analyzed Solona blockchain and their Validator Architecture.',
    achievements: [
      'Researched and analyzed Solona blockchain and their Validator Architecture.',
      'Working on a research paper on the security of Solona’s Proof of History consensus mechanism.',
    ],
  },
  {
    title: 'Software Developer',
    company: 'AINU Dev Team at Northeastern University',
    period: 'Sept 2025 - Jun 2026',
    description: 'Contributed to multiple projects in the NU AI Club.',
    achievements: [
      'Built a Semantic Legal Differenciator that uses NLP to differentiate between similar legal contracts.',
      'Gained experience working on full stack projects using OpenRouter APIs.',
    ],
  },
];

function ExperienceCard({
  experience,
  index,
}: {
  experience: (typeof workExperiences)[number] | (typeof campusExperiences)[number];
  index: number;
}) {
  return (
    <motion.article
      className="group relative overflow-hidden rounded-[26px] border border-[#ded7c9] bg-[#f8f5ef] p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#c9b9a5] hover:shadow-[0_18px_40px_rgba(56,48,38,.08)]"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
    >
      <div className="absolute right-0 top-0 h-28 w-28 rounded-bl-[80px] bg-[#eee8dc] transition-colors group-hover:bg-[#e8ddce]" />
      <div className="relative">
        <div className="mb-7 flex items-center justify-between">
          <span className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-[#ebe4d7] text-[#9c583f]">
            <Briefcase size={18} />
          </span>
          <span className="text-[12px] font-semibold tracking-[.14em] text-[#aaa294]">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 className="text-[23px] font-semibold leading-tight tracking-[-.04em] text-[#24231f]">
              {experience.title}
            </h3>
            <p className="mt-1.5 text-[14px] font-medium leading-snug text-[#8f513f]">
              {experience.company}
            </p>
          </div>
          <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-[#ded7c9] bg-[#f3efe7] px-3 py-1.5 text-[11px] font-medium text-[#777268]">
            <Calendar size={13} />
            {experience.period}
          </span>
        </div>

        <p className="mt-5 text-[14px] leading-6 text-[#656159]">
          {experience.description}
        </p>

        <div className="mt-6 border-t border-[#e7e1d7] pt-5">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[.16em] text-[#9a9386]">
            Highlights
          </p>
          <ul className="space-y-2.5">
            {experience.achievements.map((achievement) => (
              <li key={achievement} className="flex items-start gap-2.5 text-[13px] leading-5 text-[#45443f]">
                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#b75f45]" />
                {achievement}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.article>
  );
}

export default function Experience() {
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
            <p className="mb-5 text-[11px] font-semibold uppercase tracking-[.2em] text-[#b75f45]">The path so far</p>
            <h1 className="text-[48px] font-semibold leading-[.98] tracking-[-.06em] text-[#24231f] sm:text-[70px]">Experience<span className="text-[#b75f45]">.</span></h1>
            <p className="mt-5 max-w-2xl text-[16px] leading-7 text-[#656159] sm:text-[18px]">
              Roles and projects that have shaped how I think, build, and work with people.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-[12px] font-medium text-[#777268]">
              <span className="rounded-full border border-[#d4cdbc] bg-[#f3efe7]/70 px-4 py-2">2 professional roles</span>
              <span className="rounded-full border border-[#d4cdbc] bg-[#f3efe7]/70 px-4 py-2">3 campus experiences</span>
            </div>
          </div>
        </motion.header>

        <section className="mb-16">
          <div className="mb-7 flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[.18em] text-[#b75f45]">01 · Professional</p>
              <h2 className="text-[30px] font-semibold tracking-[-.045em] text-[#24231f] sm:text-[38px]">Work experience</h2>
            </div>
            <span className="hidden text-[12px] text-[#9a9386] sm:block">Learning through people and practice</span>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {workExperiences.map((experience, index) => (
              <ExperienceCard key={experience.title} experience={experience} index={index} />
            ))}
          </div>
        </section>

        <section>
          <div className="mb-7 flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[.18em] text-[#b75f45]">02 · Northeastern</p>
              <h2 className="text-[30px] font-semibold tracking-[-.045em] text-[#24231f] sm:text-[38px]">Campus & research</h2>
            </div>
            <ArrowUpRight className="mb-1 hidden text-[#b75f45] sm:block" size={22} />
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {campusExperiences.map((experience, index) => (
              <ExperienceCard key={experience.title} experience={experience} index={index} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
