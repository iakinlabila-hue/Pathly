import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';

const tiers = [
  {
    title: 'Free',
    price: '₦0',
    description: 'A first clarity scan for people who need a strong starting point.',
    features: ['One career clarity scan', 'Top 1 recommended path', 'Top 3 skill gaps', 'First week of roadmap', 'Next best action'],
  },
  {
    title: 'Pro',
    price: '₦5,000 one-time',
    description: 'The full report for people ready to commit to one direction and execute.',
    features: ['Full career clarity report', 'Top 3 recommended paths', 'Full skill gap report', 'Full 30, 60, or 90-day roadmap', 'Portfolio project', 'Task tracker'],
    featured: true,
  },
  {
    title: 'Premium Review',
    price: '₦25,000',
    description: 'AI report plus human review for users who want direct feedback.',
    features: ['Everything in Pro', 'Human career review', 'CV review', 'LinkedIn review', 'Portfolio feedback'],
  },
];

export default function PricingPage() {
  return (
    <div className="px-6 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <div className="eyebrow">Pricing</div>
          <h1 className="section-title mt-4">Pay only when you need the full roadmap.</h1>
          <p className="mt-4 text-base leading-7 text-obsidian/72">
            Free gets you a clear preview. Pro unlocks the full diagnosis, roadmap, portfolio project, and progress tracking.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {tiers.map((tier) => (
            <article key={tier.title} className={`panel flex h-full flex-col p-7 ${tier.featured ? 'border-obsidian bg-obsidian text-white' : ''}`}>
              <div className="flex items-center justify-between">
                <h2 className={`font-display text-2xl font-semibold ${tier.featured ? 'text-white' : 'text-obsidian'}`}>{tier.title}</h2>
                {tier.featured ? <span className="rounded-full bg-white/12 px-3 py-1 text-xs uppercase tracking-[0.24em] text-white/80">Best value</span> : null}
              </div>
              <div className={`mt-6 text-4xl font-semibold ${tier.featured ? 'text-white' : 'text-obsidian'}`}>{tier.price}</div>
              <p className={`mt-3 text-sm leading-7 ${tier.featured ? 'text-white/74' : 'text-obsidian/70'}`}>{tier.description}</p>
              <ul className="mt-6 space-y-3 text-sm">
                {tier.features.map((feature) => (
                  <li key={feature} className={`flex gap-3 ${tier.featured ? 'text-white/88' : 'text-obsidian/72'}`}>
                    <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${tier.featured ? 'text-white' : 'text-jade'}`} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Link href="/signup" className={`mt-8 inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition ${tier.featured ? 'bg-white text-obsidian hover:bg-white/90' : 'border border-obsidian/10 bg-white text-obsidian hover:border-obsidian/20'}`}>
                Get Started
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}