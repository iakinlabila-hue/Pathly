import Link from 'next/link';
import {
  ArrowRight,
  BrainCircuit,
  BriefcaseBusiness,
  CheckCircle2,
  Compass,
  FolderKanban,
  ListTodo,
  Sparkles,
} from 'lucide-react';

const featureCards = [
  {
    icon: Compass,
    title: 'Career Clarity Report',
    description:
      'Understand which paths fit your strengths, experience, and market goals before investing more time or money.',
  },
  {
    icon: BrainCircuit,
    title: 'Skill Gap Analysis',
    description:
      'See what you already have, what is transferable, and what skills actually matter for the path you choose.',
  },
  {
    icon: ListTodo,
    title: 'Personalized Career Roadmap',
    description:
      'Get a clear 30, 60, or 90-day sequence of practical weekly tasks instead of random advice.',
  },
  {
    icon: CheckCircle2,
    title: 'Weekly Task Tracker',
    description:
      'Stay accountable with visible progress across weekly tasks, practical exercises, and outputs.',
  },
  {
    icon: FolderKanban,
    title: 'Portfolio Project Suggestions',
    description:
      'Build proof of work that matches your target role, not generic projects copied from tutorials.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Career Direction for Real Life',
    description:
      'Designed for students, career switchers, fresh graduates, and early-career professionals navigating uncertain markets.',
  },
];

const steps = [
  'Tell Pathly about your background, skills, interests, and career goals.',
  'Let the AI compare realistic career paths and identify your strongest fit.',
  'Receive a structured report, skill gap map, and weekly roadmap you can act on immediately.',
];

const faqs = [
  {
    question: 'Is this a job application tracker?',
    answer:
      'No. Pathly starts earlier in the journey. It helps users choose the right direction before they start chasing roles or courses blindly.',
  },
  {
    question: 'Who is this best for?',
    answer:
      'Students, fresh graduates, unemployed professionals, freelancers, and career switchers who need clarity and a realistic next-step plan.',
  },
  {
    question: 'Will I get course recommendations?',
    answer:
      'Only indirectly through the roadmap. The product focuses on clarity, proof of work, and execution rather than random course lists.',
  },
  {
    question: 'Can I start for free?',
    answer:
      'Yes. The free plan gives one scan, a best-fit preview, top skill gaps, first-week roadmap access, and the next best action.',
  },
];

const pricing = [
  {
    title: 'Free',
    price: '₦0',
    description: 'A strong preview for people who need clarity fast.',
    features: [
      'One career clarity scan',
      'Top 1 recommended path',
      'Top 3 skill gaps',
      'First week of roadmap',
    ],
  },
  {
    title: 'Pro',
    price: '₦5,000',
    description: 'Full report access for people ready to move with structure.',
    features: [
      'Full career clarity report',
      'Top 3 recommended paths',
      'Full skill gap report',
      'Full 30, 60, or 90-day roadmap',
      'Portfolio project suggestions',
      'Task tracker',
    ],
    featured: true,
  },
  {
    title: 'Premium Review',
    price: '₦25,000',
    description: 'Human review layered on top of the AI output.',
    features: [
      'Everything in Pro',
      'Human career review',
      'CV review',
      'LinkedIn review',
      'Portfolio feedback',
    ],
  },
];

export default function HomePage() {
  return (
    <div className="pb-20">
      <section className="relative overflow-hidden px-6 pb-20 pt-10 lg:px-8 lg:pt-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <div className="eyebrow mb-4">AI career clarity for uncertain beginnings</div>
            <h1 className="font-display text-5xl font-semibold tracking-tight text-obsidian md:text-6xl xl:text-7xl">
              Confused about your career path? Get clarity before taking another course.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-obsidian/72 md:text-xl">
              Pathly analyzes your background, skills, interests, and goals to recommend career paths,
              identify skill gaps, and build a practical roadmap with weekly tasks.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/assessment"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-obsidian px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-obsidian/88"
              >
                Find My Career Path
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center rounded-full border border-obsidian/10 bg-white px-6 py-3.5 text-sm font-semibold text-obsidian shadow-panel transition hover:border-obsidian/20"
              >
                Explore Pricing
              </Link>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                ['Top 3 career paths', 'Generated from your profile and market goals'],
                ['Weekly execution plan', 'Specific tasks instead of vague motivation'],
                ['Portfolio proof ideas', 'Outputs tailored to your chosen path'],
              ].map(([label, caption]) => (
                <div key={label} className="rounded-3xl border border-white/70 bg-white/72 p-4 shadow-panel backdrop-blur">
                  <div className="font-display text-lg font-semibold text-obsidian">{label}</div>
                  <p className="mt-2 text-sm leading-6 text-obsidian/70">{caption}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="panel grid-overlay relative overflow-hidden p-6 md:p-8">
            <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-jade to-transparent" />
            <div className="flex items-center justify-between rounded-3xl bg-obsidian px-5 py-4 text-white">
              <div>
                <div className="text-sm uppercase tracking-[0.24em] text-white/60">Career signal</div>
                <div className="font-display text-2xl font-semibold">Product Designer</div>
              </div>
              <div className="rounded-full bg-white/10 px-4 py-2 text-sm">91% fit</div>
            </div>
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl bg-white p-5 shadow-panel">
                <div className="flex items-center gap-3 text-sm font-semibold text-obsidian">
                  <Sparkles className="h-4 w-4 text-ember" />
                  Best-fit reasons
                </div>
                <ul className="mt-3 space-y-3 text-sm leading-6 text-obsidian/72">
                  <li>Strong interest in problem-solving and visual communication</li>
                  <li>Transferable research and presentation skills already visible</li>
                  <li>Good alignment with remote and flexible work preferences</li>
                </ul>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-3xl bg-jade/10 p-5">
                  <div className="text-sm font-semibold text-jade">Priority skills</div>
                  <ul className="mt-3 space-y-2 text-sm text-obsidian/72">
                    <li>User research</li>
                    <li>Wireframing</li>
                    <li>Figma</li>
                  </ul>
                </div>
                <div className="rounded-3xl bg-ember/10 p-5">
                  <div className="text-sm font-semibold text-ember">Next action</div>
                  <p className="mt-3 text-sm leading-6 text-obsidian/72">
                    Audit your existing work, then complete one case-study style redesign this week.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex max-w-2xl flex-col gap-4">
            <div className="eyebrow">What you get</div>
            <h2 className="section-title">A career navigation system designed for people who need direction, not noise.</h2>
            <p className="text-lg leading-8 text-obsidian/72">
              Every report is built to answer three questions clearly: what fits you, what you are missing, and what you should do next.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {featureCards.map((card) => {
              const Icon = card.icon;
              return (
                <article key={card.title} className="panel p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-obsidian text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-obsidian">{card.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-obsidian/70">{card.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="px-6 py-16 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <div className="eyebrow">How It Works</div>
            <h2 className="section-title mt-4">From uncertainty to an actionable path in one guided flow.</h2>
            <p className="mt-4 text-lg leading-8 text-obsidian/72">
              The product is intentionally simple: collect the right career signals, generate a structured diagnosis, then turn it into weekly tasks and portfolio proof.
            </p>
          </div>
          <div className="space-y-4">
            {steps.map((step, index) => (
              <div key={step} className="panel flex gap-5 p-6">
                <div className="font-display text-3xl font-semibold text-jade">0{index + 1}</div>
                <p className="text-base leading-7 text-obsidian/74">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4">
            <div className="eyebrow">Pricing</div>
            <h2 className="section-title">Start free, unlock the full roadmap when you are ready to move.</h2>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {pricing.map((tier) => (
              <article
                key={tier.title}
                className={`panel flex h-full flex-col p-7 ${tier.featured ? 'border-obsidian bg-obsidian text-white' : ''}`}
              >
                <div className="flex items-center justify-between">
                  <h3 className={`font-display text-2xl font-semibold ${tier.featured ? 'text-white' : 'text-obsidian'}`}>
                    {tier.title}
                  </h3>
                  {tier.featured ? (
                    <span className="rounded-full bg-white/12 px-3 py-1 text-xs uppercase tracking-[0.24em] text-white/80">
                      Most Popular
                    </span>
                  ) : null}
                </div>
                <div className={`mt-5 text-4xl font-semibold ${tier.featured ? 'text-white' : 'text-obsidian'}`}>
                  {tier.price}
                </div>
                <p className={`mt-3 text-sm leading-7 ${tier.featured ? 'text-white/72' : 'text-obsidian/72'}`}>
                  {tier.description}
                </p>
                <ul className="mt-6 space-y-3 text-sm">
                  {tier.features.map((feature) => (
                    <li key={feature} className={`flex gap-3 ${tier.featured ? 'text-white/86' : 'text-obsidian/72'}`}>
                      <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${tier.featured ? 'text-white' : 'text-jade'}`} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/pricing"
                  className={`mt-8 inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition ${
                    tier.featured
                      ? 'bg-white text-obsidian hover:bg-white/90'
                      : 'border border-obsidian/10 bg-white text-obsidian hover:border-obsidian/20'
                  }`}
                >
                  View Details
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <div className="eyebrow">FAQ</div>
            <h2 className="section-title mt-4">Answers for people starting from uncertainty.</h2>
          </div>
          <div className="mt-10 space-y-4">
            {faqs.map((faq) => (
              <article key={faq.question} className="panel p-6">
                <h3 className="font-display text-xl font-semibold text-obsidian">{faq.question}</h3>
                <p className="mt-3 text-sm leading-7 text-obsidian/72">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}