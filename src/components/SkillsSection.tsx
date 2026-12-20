import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Brain, Code2, Database, Layers, Server, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolio';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  programming: Code2,
  frontend: Layers,
  backend: Server,
  database: Database,
  aiml: Brain,
  tools: Wrench,
};

export function SkillsSection() {
  const shouldReduceMotion = useReducedMotion();
  const [selected, setSelected] = useState('all');

  const visible =
    selected === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selected);

  return (
    <section
      id="skills"
      className="relative z-10 border-t border-white/10 bg-[#050505] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-display text-sm font-semibold tracking-[0.28em] text-[#FF2020]">
              TECHNICAL ARSENAL
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.3rem,4.4vw,3.6rem)] font-bold leading-[1.06] tracking-[0.02em] text-white">
              SKILLS &amp; <span className="crimson-gradient-text">TECHNOLOGIES.</span>
            </h2>
          </motion.div>

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selected === 'all'}
              onClick={() => setSelected('all')}
              className={`angular-btn-clip px-4 py-2 font-display text-xs font-semibold tracking-[0.16em] whitespace-nowrap shrink-0 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020] ${
                selected === 'all'
                  ? 'bg-[#FF2020] text-white shadow-[0_0_20px_rgba(255,32,32,0.45)]'
                  : 'border border-white/15 bg-[#111111] text-[#A0A0A0] hover:border-[#FF2020]/60 hover:text-white'
              }`}
            >
              ALL
            </button>
            {SKILL_CATEGORIES.map((cat) => {
              const active = selected === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelected(cat.id)}
                  className={`angular-btn-clip px-4 py-2 font-display text-xs font-semibold tracking-[0.16em] whitespace-nowrap shrink-0 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2020] ${
                    active
                      ? 'bg-[#FF2020] text-white shadow-[0_0_20px_rgba(255,32,32,0.45)]'
                      : 'border border-white/15 bg-[#111111] text-[#A0A0A0] hover:border-[#FF2020]/60 hover:text-white'
                  }`}
                >
                  {cat.label.toUpperCase()}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selected}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className={`mt-12 grid gap-6 ${
              selected === 'all'
                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                : 'grid-cols-1'
            }`}
          >
            {visible.map((category) => {
              const Icon = CATEGORY_ICONS[category.id] || Code2;
              return (
                <article
                  key={category.id}
                  className="crimson-panel angular-clip flex h-full flex-col p-7"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center border border-[#FF2020]/45 bg-[#FF2020]/10 text-[#FF2020] angular-btn-clip">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="font-display text-2xl font-bold tracking-[0.06em] text-white">
                        {category.label.toUpperCase()}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#A0A0A0]">
                    {category.summary}
                  </p>

                  <div
                    className={`mt-6 grid gap-3 ${
                      selected === 'all' ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                    }`}
                  >
                    {category.items.map((tech) => (
                      <div
                        key={tech.name}
                        className="group/item flex items-center gap-3.5 border border-white/8 bg-[#0b0b0b] px-4 py-3 transition-all hover:border-[#FF2020]/55 hover:bg-[#140707]"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#FF2020]/35 bg-[#FF2020]/10 font-mono text-xs font-medium text-[#FF2020] transition-all group-hover/item:border-[#FF2020] group-hover/item:bg-[#FF2020] group-hover/item:text-white">
                          {tech.mark}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-white">{tech.name}</p>
                          <p className="truncate text-xs text-[#A0A0A0]">{tech.note}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
