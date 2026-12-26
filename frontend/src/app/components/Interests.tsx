import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Shuffle } from 'lucide-react';

type Sector = 'Combat' | 'Court' | 'Gym' | 'Music' | 'Community';

interface Holding {
  ticker: string;
  name: string;
  sector: Sector;
  status: string;
  since: string;
  bestResult: string;
  /** Rough share of a typical week. Relative values; they don't need to sum to 100. */
  weight: number;
  description: string;
  lesson: string;
  image: string;
}

const holdings: Holding[] = [
  {
    ticker: 'KRTE',
    name: 'Karate',
    sector: 'Combat',
    status: 'Active',
    since: '2011–2014, 2021 — now',
    bestResult: 'Black belt',
    weight: 14,
    description:
      'A black belt, with experience in Taekwondo, Tongsudo, and Jiu Jitsu—and a few gold medals from local tournaments.',
    lesson: 'Compounding is real. Small reps, repeated for years, beat any single big session.',
    image: 'https://th.bing.com/th/id/OIP.krdRtLu3sMbH5i4407b2HwHaE7?w=252&h=180&c=7&r=0&o=7&pid=1.7&rm=3',
  },
  {
    ticker: 'LIFT',
    name: 'Weightlifting',
    sector: 'Gym',
    status: 'Active',
    since: '2022 — now',
    bestResult: '100+ week streak',
    weight: 24,
    description:
      'Trying to stay consistent with my workout routine. Using my own custom split: push, pull, shoulders and forearms, legs and core.',
    lesson: 'Consistency beats timing. Showing up every week matters more than the perfect program.',
    image: 'https://th.bing.com/th/id/OIP.w1x1hZZBMz3RwiCxXwn0EwHaE8?w=264&h=180&c=7&r=0&o=7&pid=1.7&rm=3',
  },
  {
    ticker: 'HOOP',
    name: 'Basketball',
    sector: 'Court',
    status: 'Pickup',
    since: '2017 — now',
    bestResult: 'Marino regular',
    weight: 18,
    description:
      'Runs at the Marino (Northeastern Gym) all the time. Always down to shoot around and play some games.',
    lesson: 'Read the room. The best play depends on who else is on the floor.',
    image: 'https://as2.ftcdn.net/v2/jpg/05/74/25/13/1000_F_574251350_23iR88JTtQbUldUkWBlaY5JLhMUq1hwG.jpg',
  },
  {
    ticker: 'TNNS',
    name: 'Tennis',
    sector: 'Court',
    status: 'Active',
    since: '2021 — now',
    bestResult: 'Intramural finalist',
    weight: 12,
    description:
      'Played on my high school team. Now I’m trying to get on court as much as I can for fun.',
    lesson: 'Manage the downside. Most points are lost on unforced errors, not won on winners.',
    image: 'https://th.bing.com/th/id/OIP.vF1o9YvVebvVCjn6Hi7OEQHaFm?w=255&h=193&c=7&r=0&o=7&pid=1.7&rm=3',
  },
  {
    ticker: 'GUIT',
    name: 'Guitar',
    sector: 'Music',
    status: 'Practicing',
    since: '2018 — now',
    bestResult: 'Trinity Grade 6',
    weight: 14,
    description:
      'Learning new songs—let me know if you have any recommendations! Passed grade 6 acoustic guitar exam from Trinity College London. Taught 10+ students.',
    lesson: 'Long horizons pay. The hard parts only get easy if you stay in long enough.',
    image: 'https://images.pexels.com/photos/8199237/pexels-photo-8199237.jpeg?cs=srgb&dl=pexels-jeffrey-jeremiah-8199237.jpg&fm=jpg',
  },
  {
    ticker: 'UTSV',
    name: 'UTSAV PAAC rep',
    sector: 'Community',
    status: 'Ongoing',
    since: '2024 — now',
    bestResult: 'Showcase performer',
    weight: 10,
    description:
      "Representing UTSAV (Northeastern's South Asian cultural organization) at PAAC (Pan-Asian American Council).",
    lesson: 'Diversify. The best returns come from the people you invest time in.',
    image: 'https://th.bing.com/th/id/OIP.8YiQVDiTAeYshmklfHJsKQAAAA?w=132&h=150&c=7&r=0&o=7&pid=1.7&rm=3',
  },
];

const sectorColors: Record<Sector, string> = {
  Combat: '#24231f',
  Gym: '#5f5a50',
  Court: '#c9b9a3',
  Music: '#8a8377',
  Community: '#ded3c1',
};

const sectors = Array.from(new Set(holdings.map((h) => h.sector)));

export default function Interests() {
  const [filter, setFilter] = useState<Sector | 'All'>('All');
  const [selectedTicker, setSelectedTicker] = useState(holdings[0].ticker);

  const visible = useMemo(
    () => (filter === 'All' ? holdings : holdings.filter((h) => h.sector === filter)),
    [filter],
  );

  const selected = holdings.find((h) => h.ticker === selectedTicker) ?? holdings[0];
  const totalWeight = holdings.reduce((sum, h) => sum + h.weight, 0);

  const changeFilter = (next: Sector | 'All') => {
    setFilter(next);
    const list = next === 'All' ? holdings : holdings.filter((h) => h.sector === next);
    if (!list.some((h) => h.ticker === selectedTicker)) setSelectedTicker(list[0].ticker);
  };

  const step = (dir: 1 | -1) => {
    const idx = visible.findIndex((h) => h.ticker === selected.ticker);
    const next = visible[(idx + dir + visible.length) % visible.length];
    setSelectedTicker(next.ticker);
  };

  const pickRandom = () => {
    const pool = holdings.filter((h) => h.ticker !== selected.ticker);
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setFilter('All');
    setSelectedTicker(pick.ticker);
  };

  return (
    <div className="portfolio-page mx-auto max-w-[1380px] px-5 py-12 sm:px-8 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <motion.header
          className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <div className="max-w-xl">
            <h1 className="mb-4 text-[44px] font-semibold leading-[1] tracking-[-.055em] sm:text-[60px]">
              My other portfolio
            </h1>
            <p className="text-[16px] leading-7 text-[#777268] sm:text-[17px]">
              Everything I invest time in outside class, held like positions.
              Pick a holding to open it.
            </p>
          </div>
          <button
            type="button"
            onClick={pickRandom}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[#24231f] px-5 py-3 text-[13px] font-semibold text-[#f3efe7] transition-colors hover:bg-[#b75f45] sm:self-auto"
          >
            <Shuffle size={15} aria-hidden="true" />
            Pick one for me
          </button>
        </motion.header>

        {/* Allocation bar */}
        <div className="mb-8">
          <div className="font-mono-ui mb-2 flex items-center justify-between text-[11px] text-[#8a8377]">
            <span>Allocation of my week</span>
            <span className="hidden sm:inline">{selected.name} · {Math.round((selected.weight / totalWeight) * 100)}%</span>
          </div>
          <div className="flex h-4 gap-1" role="group" aria-label="Allocation of my week">
            {holdings.map((h) => {
              const isSelected = h.ticker === selected.ticker;
              return (
                <button
                  key={h.ticker}
                  type="button"
                  onClick={() => {
                    if (filter !== 'All' && filter !== h.sector) setFilter('All');
                    setSelectedTicker(h.ticker);
                  }}
                  title={`${h.name} · ${Math.round((h.weight / totalWeight) * 100)}%`}
                  aria-label={`${h.name}, ${Math.round((h.weight / totalWeight) * 100)} percent`}
                  className="h-full rounded-[3px] transition-all duration-300 hover:opacity-80"
                  style={{
                    flexGrow: h.weight,
                    flexBasis: 0,
                    backgroundColor: isSelected ? '#b75f45' : sectorColors[h.sector],
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* Sector filters */}
        <div className="mb-6 flex flex-wrap gap-2">
          {(['All', ...sectors] as const).map((s) => {
            const active = filter === s;
            return (
              <button
                key={s}
                type="button"
                onClick={() => changeFilter(s)}
                aria-pressed={active}
                className={`rounded-full border px-4 py-2 text-[12px] font-medium transition-colors ${
                  active
                    ? 'border-[#24231f] bg-[#24231f] text-[#f3efe7]'
                    : 'border-[#d4cdbc] bg-[#f8f5ef] text-[#56534b] hover:border-[#b9ad98]'
                }`}
              >
                {s === 'All' ? 'All holdings' : s}
              </button>
            );
          })}
        </div>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          {/* Holdings table */}
          <section
            className="rounded-[20px] bg-[#ebe3d6] p-2 sm:p-3"
            aria-label="Holdings"
          >
            <div className="font-mono-ui grid grid-cols-[64px_1fr_auto] px-3 pb-2 pt-2 text-[10px] uppercase tracking-[.08em] text-[#8a8377]">
              <span>Ticker</span>
              <span>Holding</span>
              <span>Status</span>
            </div>
            <ul className="space-y-1">
              {visible.map((h) => {
                const active = h.ticker === selected.ticker;
                return (
                  <li key={h.ticker}>
                    <button
                      type="button"
                      onClick={() => setSelectedTicker(h.ticker)}
                      aria-current={active}
                      className={`grid w-full grid-cols-[64px_1fr_auto] items-center rounded-[12px] px-3 py-3 text-left transition-colors ${
                        active ? 'bg-[#24231f]' : 'hover:bg-[#e2d8c8]'
                      }`}
                    >
                      <span
                        className={`font-mono-ui text-[12px] font-medium ${
                          active ? 'text-[#e08a6e]' : 'text-[#24231f]'
                        }`}
                      >
                        {h.ticker}
                      </span>
                      <span>
                        <span
                          className={`block text-[14px] font-semibold ${
                            active ? 'text-[#f3efe7]' : 'text-[#24231f]'
                          }`}
                        >
                          {h.name}
                        </span>
                        <span
                          className={`block text-[11px] ${
                            active ? 'text-[#a8a091]' : 'text-[#8a8377]'
                          }`}
                        >
                          {h.sector}
                        </span>
                      </span>
                      <span
                        className={`font-mono-ui text-[11px] ${
                          active ? 'text-[#f3efe7]' : 'text-[#56534b]'
                        }`}
                      >
                        {h.status}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Detail panel */}
          <section
            className="relative overflow-hidden rounded-[20px] bg-[#24231f] p-5 sm:p-6"
            aria-live="polite"
            aria-label="Selected holding"
          >
            <div className="absolute right-5 top-5 flex gap-2 sm:right-6 sm:top-6">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous holding"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#4a4740] text-[#f3efe7] transition-colors hover:border-[#b75f45] hover:bg-[#b75f45]"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next holding"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#4a4740] text-[#f3efe7] transition-colors hover:border-[#b75f45] hover:bg-[#b75f45]"
              >
                <ChevronRight size={16} />
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selected.ticker}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <p className="font-mono-ui mb-1 text-[11px] text-[#e08a6e]">
                  {selected.ticker} · {selected.sector}
                </p>
                <h2 className="font-display mb-6 pr-24 text-[44px] uppercase leading-[1] tracking-[.01em] text-[#f3efe7] sm:text-[56px]">
                  {selected.name}
                </h2>

                <div className="mb-6 flex flex-col gap-5 sm:flex-row sm:items-center">
                  <div className="h-[120px] w-full shrink-0 overflow-hidden rounded-[10px] bg-[#35332e] sm:w-[160px]">
                    <img
                      src={selected.image}
                      alt=""
                      className="h-full w-full object-cover opacity-90"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  </div>
                  <dl className="grid grid-cols-[100px_1fr] gap-y-2 text-[12px]">
                    <dt className="text-[#a8a091]">Since</dt>
                    <dd className="font-semibold text-[#f3efe7]">{selected.since}</dd>
                    <dt className="text-[#a8a091]">Best result</dt>
                    <dd className="font-semibold text-[#f3efe7]">{selected.bestResult}</dd>
                    <dt className="text-[#a8a091]">Status</dt>
                    <dd className="font-semibold text-[#e08a6e]">{selected.status}</dd>
                  </dl>
                </div>

                <p className="mb-6 text-[14px] leading-6 text-[#d9d2c5]">
                  {selected.description}
                </p>

                <div className="flex flex-col gap-1 rounded-[10px] border border-[#3d3a34] px-4 py-3 sm:flex-row sm:gap-4">
                  <span className="font-mono-ui shrink-0 text-[11px] text-[#e08a6e]">
                    Market lesson
                  </span>
                  <p className="text-[12px] leading-5 text-[#f3efe7]">{selected.lesson}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </section>
        </div>
      </div>
    </div>
  );
}
