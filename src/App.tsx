import { Calendar, ExternalLink, Laptop, MapPin, Recycle } from 'lucide-react';
import { MILESTONES, STATS } from './data/impact';

const STAT_ICONS = [Laptop, MapPin, Recycle];

export default function App() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Laptop className="h-6 w-6 text-sky-600" />
            <span className="text-lg font-semibold tracking-tight">SITS Impact</span>
          </div>
          <a
            href="https://sitservices.org"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-sky-600"
          >
            sitservices.org
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-12">
        <section className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-sky-600">
            Student Information Technology Services
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Refurbishing tech for our community.
          </h1>
          <p className="mt-3 text-base text-slate-600">
            Tracking hardware refurbished and donated by SITS students at Plymouth-Canton
            Educational Park.
          </p>
        </section>

        <section className="mt-10 grid gap-4 sm:grid-cols-3">
          {STATS.map((stat, idx) => {
            const Icon = STAT_ICONS[idx % STAT_ICONS.length];
            return (
              <div
                key={stat.label}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-500">{stat.label}</span>
                  <Icon className="h-5 w-5 text-sky-600" />
                </div>
                <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-slate-600">{stat.detail}</p>
              </div>
            );
          })}
        </section>

        <section className="mt-12">
          <h2 className="text-lg font-semibold text-slate-900">Recent Highlights</h2>
          <div className="mt-4 space-y-3">
            {MILESTONES.map((item) => (
              <div
                key={item.recipient}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-semibold text-slate-900">{item.recipient}</h3>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <Calendar className="h-3.5 w-3.5" />
                    {item.date}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-slate-600">{item.summary}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
