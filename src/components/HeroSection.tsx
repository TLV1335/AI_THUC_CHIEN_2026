import type { TeamInfo } from "@/lib/schemas";

interface HeroSectionProps {
  team: TeamInfo;
}

export function HeroSection({ team }: HeroSectionProps) {
  return (
    <header className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.9fr] lg:items-center">
          <div className="min-w-0 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3.5 py-1 text-xs font-semibold tracking-wider text-indigo-200 uppercase">
              Team Profile · PM · BA · FE · BE
            </span>
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {team.name}
            </h1>
            <p className="text-lg font-medium text-indigo-200 sm:text-xl">
              {team.slogan}
            </p>
            <p className="max-w-2xl text-base leading-relaxed text-slate-300">
              {team.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#members"
                className="inline-flex items-center justify-center rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300"
              >
                Khám phá 4 thành viên
              </a>
              <a
                href={`mailto:${team.contactEmail}`}
                className="inline-flex items-center justify-center rounded-xl border border-slate-600 bg-slate-800/70 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-400 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-300"
              >
                Liên hệ: {team.contactEmail}
              </a>
            </div>
          </div>

          <aside className="min-w-0 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <p className="text-xs font-semibold tracking-wider text-indigo-300 uppercase">
              Dự án tiêu biểu của Team
            </p>
            <h2 className="mt-2 text-lg font-semibold text-white">
              {team.featuredTeamProfile.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {team.featuredTeamProfile.summary}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href={team.featuredTeamProfile.repository}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-indigo-300 underline decoration-indigo-400/50 underline-offset-4 hover:text-indigo-200"
              >
                Xem Repository trên GitHub →
              </a>
            </div>
          </aside>
        </div>
      </div>
    </header>
  );
}
