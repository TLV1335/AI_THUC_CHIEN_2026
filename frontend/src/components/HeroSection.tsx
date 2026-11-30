import type { TeamInfo } from "@/lib/schemas";

interface HeroSectionProps {
  team: TeamInfo;
}

export function HeroSection({ team }: HeroSectionProps) {
  return (
    <header className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-[1.25fr_0.95fr] lg:items-center lg:gap-12">
          <div className="min-w-0 space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3.5 py-1 text-xs font-semibold tracking-wide text-indigo-200">
              Đội ngũ phát triển sản phẩm · PM · BA · FE · BE
            </span>
            <h1 className="hero-title font-bold tracking-tight text-white">
              {team.name}
            </h1>
            <p className="text-lg font-medium text-indigo-200 sm:text-xl">
              {team.slogan}
            </p>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {team.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#members"
                className="inline-flex items-center justify-center rounded-xl bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300"
              >
                Xem 4 thành viên
              </a>
              <a
                href={`mailto:${team.contactEmail}`}
                className="inline-flex items-center justify-center rounded-xl border border-slate-600 bg-slate-800/70 px-5 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-slate-400 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-300"
              >
                Gmail: {team.contactEmail}
              </a>
            </div>
          </div>

          <aside className="min-w-0 rounded-2xl border border-white/15 bg-white/5 p-6 shadow-xl backdrop-blur">
            <p className="text-xs font-semibold tracking-wider text-indigo-300 uppercase">
              Hồ sơ dự án tiêu biểu
            </p>
            <h2 className="mt-2 text-lg font-semibold text-white">
              {team.featuredTeamProfile.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {team.featuredTeamProfile.summary}
            </p>
            <div className="mt-5 border-t border-white/10 pt-4">
              <a
                href={team.featuredTeamProfile.repository}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-sm font-medium text-indigo-300 transition hover:text-indigo-200"
              >
                Mã nguồn trên GitHub ↗
              </a>
            </div>
          </aside>
        </div>
      </div>
    </header>
  );
}
