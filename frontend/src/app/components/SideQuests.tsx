import { motion } from 'motion/react';
import { Calendar, Award, Tag } from 'lucide-react';

type QuestStatus = 'ACTIVE' | 'IN_PROGRESS' | 'COMPLETE' | 'QUEUED' | 'ONGOING';

interface SideQuest {
  slug: string;
  title: string;
  status: QuestStatus;
  started: string;
  description: string;
  progress: number | null;
  tags: string[];
  rewards: string[];
}

const sideQuests: SideQuest[] = [
  {
    slug: 'master_guitar',
    title: 'Master the guitar',
    status: 'IN_PROGRESS',
    started: '2018',
    description:
      'Pursuing Trinity College grade exams; goal is to comp and lead in any jam by ear.',
    progress: 75,
    tags: ['music', 'long-term'],
    rewards: ['Taught 10+ students', 'Trinity Grade 5'],
  },
  {
    slug: 'hoops',
    title: 'Pickup basketball',
    status: 'ONGOING',
    started: '2017',
    description:
      'Runs at the Marino Center most weeks. Working on a reliable corner three.',
    progress: null,
    tags: ['sport', 'team'],
    rewards: [],
  },
  {
    slug: 'tennis_grind',
    title: 'Tennis — break NTRP 4.5',
    status: 'ACTIVE',
    started: '2021',
    description:
      'Weekly singles + club ladder. Focused on second-serve consistency and net game.',
    progress: 60,
    tags: ['sport', 'cardio'],
    rewards: ['Intramural finalist'],
  },
  {
    slug: 'gym_consistency',
    title: 'Lift 4x/week, every week',
    status: 'ACTIVE',
    started: '2022',
    description:
      'Push/pull/legs split. Tracking PRs on squat, bench, and deadlift in a personal log.',
    progress: 85,
    tags: ['strength', 'health'],
    rewards: ['100+ week streak'],
  },
  {
    slug: 'utsav',
    title: 'Build with UTSAV',
    status: 'ONGOING',
    started: '2024',
    description:
      "Helping run Northeastern's South Asian cultural club — events, performances, community.",
    progress: null,
    tags: ['community', 'culture'],
    rewards: ['Showcase performer'],
  },
  {
    slug: 'boxing_basics',
    title: 'Boxing fundamentals',
    status: 'IN_PROGRESS',
    started: '2024',
    description:
      'Heavy-bag work + footwork drills. Goal: a clean 1-2-slip-2 combo at speed.',
    progress: 35,
    tags: ['sport', 'discipline'],
    rewards: [],
  },
];

const statusStyles: Record<QuestStatus, { badge: string; node: string }> = {
  ACTIVE: {
    badge: 'text-white border-neutral-600 bg-neutral-800',
    node: 'bg-white border-white',
  },
  IN_PROGRESS: {
    badge: 'text-neutral-200 border-neutral-700 bg-neutral-900',
    node: 'bg-neutral-300 border-neutral-300',
  },
  ONGOING: {
    badge: 'text-neutral-200 border-neutral-700 bg-neutral-900',
    node: 'bg-neutral-400 border-neutral-400',
  },
  COMPLETE: {
    badge: 'text-neutral-300 border-neutral-700 bg-neutral-900',
    node: 'bg-neutral-500 border-neutral-500',
  },
  QUEUED: {
    badge: 'text-neutral-500 border-neutral-800 bg-neutral-950',
    node: 'bg-neutral-950 border-neutral-700',
  },
};

const sorted = [...sideQuests].sort(
  (a, b) => parseInt(b.started, 10) - parseInt(a.started, 10),
);

export default function SideQuests() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-black">
      <div className="max-w-6xl mx-auto">
        <motion.h1
          className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300 mb-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Side Quests
        </motion.h1>
        <motion.p
          className="text-lg text-neutral-400 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Things I'm leveling up outside of work and school.
        </motion.p>

        <div className="relative">
          {/* Vertical spine */}
          <div className="absolute top-0 bottom-0 left-4 md:left-1/2 md:-translate-x-1/2 w-px bg-gradient-to-b from-neutral-800 via-neutral-700 to-neutral-800" />

          <div className="space-y-12 md:space-y-16">
            {sorted.map((quest, i) => {
              const styles = statusStyles[quest.status];
              const isLeft = i % 2 === 0;

              return (
                <motion.div
                  key={quest.slug}
                  className="relative"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                >
                  {/* Timeline node */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-6 z-10">
                    <div
                      className={`w-4 h-4 rounded-full border-2 ${styles.node} ring-4 ring-black`}
                    />
                  </div>

                  {/* Card */}
                  <div
                    className={`pl-12 md:pl-0 ${
                      isLeft
                        ? 'md:pr-[calc(50%+2rem)]'
                        : 'md:pl-[calc(50%+2rem)]'
                    }`}
                  >
                    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 hover:border-neutral-700 transition-all group">
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex items-center gap-2 text-xs text-neutral-500">
                          <Calendar size={12} />
                          <span className="font-mono tracking-wider">{quest.started}</span>
                        </div>
                        <span
                          className={`shrink-0 text-[10px] tracking-wider px-2 py-0.5 rounded border font-medium ${styles.badge}`}
                        >
                          {quest.status}
                        </span>
                      </div>

                      <h2 className="text-xl font-semibold text-white mb-2 group-hover:text-gray-200 transition-colors">
                        {quest.title}
                      </h2>
                      <p className="text-sm text-neutral-400 leading-relaxed mb-4">
                        {quest.description}
                      </p>

                      {quest.progress !== null && (
                        <div className="mb-4">
                          <div className="flex justify-between text-xs text-neutral-500 mb-1.5">
                            <span>Progress</span>
                            <span className="text-neutral-300 font-medium">
                              {quest.progress}%
                            </span>
                          </div>
                          <div className="h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                            <motion.div
                              className="h-full bg-gradient-to-r from-neutral-400 to-white rounded-full"
                              initial={{ width: 0 }}
                              whileInView={{ width: `${quest.progress}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.8, delay: 0.2 }}
                            />
                          </div>
                        </div>
                      )}

                      {quest.rewards.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5 mb-3">
                          <Award size={12} className="text-neutral-500" />
                          {quest.rewards.map((r) => (
                            <span
                              key={r}
                              className="px-2 py-0.5 bg-neutral-950 border border-neutral-700 rounded-full text-[11px] text-neutral-200"
                            >
                              {r}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-neutral-800/60">
                        <Tag size={12} className="text-neutral-500" />
                        {quest.tags.map((t) => (
                          <span
                            key={t}
                            className="text-[11px] text-neutral-400"
                          >
                            #{t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
