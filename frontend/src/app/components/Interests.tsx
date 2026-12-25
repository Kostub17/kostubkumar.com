import { motion } from 'motion/react';
import { Calendar, Award, Tag } from 'lucide-react';
import PageHeader from './PageHeader';

type QuestStatus = 'ACTIVE' | 'IN_PROGRESS' | 'COMPLETE' | 'QUEUED' | 'ONGOING';

interface Interest {
  slug: string;
  title: string;
  status: QuestStatus;
  started: string;
  description: string;
  image: string;
  tags: string[];
  rewards: string[];
}

const interests: Interest[] = [
  {
    slug: 'Basketball',
    title: 'Professional Pickup basketball Enjoyer',
    status: 'ONGOING',
    started: '2017- Now',
    description:
      'Runs at the Marino (Northeastern Gym) all the time. Always down to shoot around and play some games.',
    image: 'https://as2.ftcdn.net/v2/jpg/05/74/25/13/1000_F_574251350_23iR88JTtQbUldUkWBlaY5JLhMUq1hwG.jpg',
    tags: ['sport', 'team'],
    rewards: [],
  },
  {
    slug: 'Weightlifting',
    title: 'Lifting 4x/week',
    status: 'ACTIVE',
    started: '2022 - Now',
    description:
      'Trying to stay consistent with my workout routine. Using my own custom split, Push/Pull/Shoulders+Forearms/Legs+core.',
    image: 'https://th.bing.com/th/id/OIP.w1x1hZZBMz3RwiCxXwn0EwHaE8?w=264&h=180&c=7&r=0&o=7&pid=1.7&rm=3',
    tags: ['strength', 'health'],
    rewards: ['100+ week streak'],
  },
  {
    slug: 'utsav',
    title: 'UTSAV PAAC Rep',
    status: 'ONGOING',
    started: '2024',
    description:
      "Representing UTSAV (Northeastern's South Asian cultural organization) at PAAC (Pan-Asian American Council).",
    image: 'https://th.bing.com/th/id/OIP.8YiQVDiTAeYshmklfHJsKQAAAA?w=132&h=150&c=7&r=0&o=7&pid=1.7&rm=3',
    tags: ['community', 'culture'],
    rewards: ['Showcase performer'],
  },
  {
    slug: 'master_guitar',
    title: 'Master the guitar',
    status: 'IN_PROGRESS',
    started: '2018',
    description:
      'Trying to learn new songs. Let me know if you have any recommendations! Passed grade 6 acoustic guitar exam from Trinity College London.',
    image: 'https://images.pexels.com/photos/8199237/pexels-photo-8199237.jpeg?cs=srgb&dl=pexels-jeffrey-jeremiah-8199237.jpg&fm=jpg',
    tags: ['music', 'long-term'],
    rewards: ['Taught 10+ students', 'Trinity Grade 5'],
  },
  {
    slug: 'tennis_grind',
    title: 'Tennis — break NTRP 4.5',
    status: 'ACTIVE',
    started: '2021',
    description:
      'Played in my High School Team. Trying to play as much as I can for fun.',
    image: 'https://th.bing.com/th/id/OIP.vF1o9YvVebvVCjn6Hi7OEQHaFm?w=255&h=193&c=7&r=0&o=7&pid=1.7&rm=3',
    tags: ['sport', 'cardio'],
    rewards: ['Intramural finalist'],
  },
  {
    slug: 'Karate',
    title: 'Karate Champion',
    status: 'IN_PROGRESS',
    started: '2011 - 2014, 2021 - Now',
    description:
      'Black belt in Karate focusing on Taekwondo, Tongsudo, and Jiu Jitsu. Have some gold medals from local tournaments.',
    image: 'https://th.bing.com/th/id/OIP.krdRtLu3sMbH5i4407b2HwHaE7?w=252&h=180&c=7&r=0&o=7&pid=1.7&rm=3',
    tags: ['sport', 'discipline'],
    rewards: [],
  },
];

const statusStyles: Record<QuestStatus, { badge: string; node: string }> = {
  ACTIVE: {
    badge: 'text-[#24231f] border-[#d4805f] bg-[#d4805f]',
    node: 'bg-[#d4805f] border-[#d4805f]',
  },
  IN_PROGRESS: {
    badge: 'text-[#e7e1d6] border-white/15 bg-[#24231f]/70',
    node: 'bg-[#8a8377] border-[#8a8377]',
  },
  ONGOING: {
    badge: 'text-[#e7e1d6] border-white/15 bg-[#24231f]/70',
    node: 'bg-[#d4805f] border-[#d4805f]',
  },
  COMPLETE: {
    badge: 'text-[#e7e1d6] border-white/15 bg-[#24231f]/70',
    node: 'bg-[#a59e90] border-[#a59e90]',
  },
  QUEUED: {
    badge: 'text-[#a59e90] border-white/10 bg-[#24231f]/70',
    node: 'bg-[#24231f] border-white/30',
  },
};

export default function Interests() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-6xl mx-auto">
        <PageHeader title="Interests" subtitle="Things I'm leveling up outside of work and school." />

        <div className="relative">
          {/* Vertical spine */}
          <div className="absolute top-0 bottom-0 left-4 md:left-1/2 md:-translate-x-1/2 w-px bg-gradient-to-b from-white/5 via-white/20 to-white/5" />

          <div className="space-y-12 md:space-y-16">
            {interests.map((quest, i) => {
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
                      className={`w-4 h-4 rounded-full border-2 ${styles.node} ring-4 ring-[#24231f]`}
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
                    <div className="bg-[#2a2823] border border-white/10 rounded-2xl overflow-hidden transition-all hover:border-[#d4805f]/40 hover:shadow-[0_18px_40px_rgba(0,0,0,.35)] group">
                      <div className="relative aspect-video bg-[#33302a] overflow-hidden">
                        <img
                          src={quest.image}
                          alt={quest.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).style.visibility = 'hidden';
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#2a2823] via-transparent to-transparent" />
                        <span
                          className={`absolute top-3 right-3 text-[10px] tracking-wider px-2 py-0.5 rounded border font-medium backdrop-blur-sm ${styles.badge}`}
                        >
                          {quest.status}
                        </span>
                      </div>

                      <div className="p-6">
                        <div className="flex items-center gap-2 text-xs text-[#8a8377] mb-3">
                          <Calendar size={12} />
                          <span className="font-mono tracking-wider">{quest.started}</span>
                        </div>

                        <h2 className="text-xl font-semibold text-[#f3efe7] mb-2">
                          {quest.title}
                        </h2>
                        <p className="text-sm text-[#bdb5a6] leading-relaxed mb-4">
                          {quest.description}
                        </p>

                        {quest.rewards.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5 mb-3">
                          <Award size={12} className="text-[#d4805f]" />
                          {quest.rewards.map((r) => (
                            <span
                              key={r}
                              className="px-2 py-0.5 bg-[#24231f] border border-white/10 rounded-full text-[11px] text-[#e7e1d6]"
                            >
                              {r}
                            </span>
                          ))}
                        </div>
                      )}

                        <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-white/10">
                          <Tag size={12} className="text-[#8a8377]" />
                          {quest.tags.map((t) => (
                            <span
                              key={t}
                              className="text-[11px] text-[#a59e90]"
                            >
                              #{t}
                            </span>
                          ))}
                        </div>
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
