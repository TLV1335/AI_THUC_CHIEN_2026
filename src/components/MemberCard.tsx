import type { MemberSummary, Role } from "@/lib/schemas";

const ROLE_BADGE_STYLES: Record<Role, string> = {
  PM: "bg-amber-50 text-amber-800 ring-amber-600/20",
  BA: "bg-emerald-50 text-emerald-800 ring-emerald-600/20",
  FE: "bg-sky-50 text-sky-800 ring-sky-600/20",
  BE: "bg-violet-50 text-violet-800 ring-violet-600/20",
};

interface MemberCardProps {
  member: MemberSummary;
  onSelect: (memberId: string) => void;
}

export function MemberCard({ member, onSelect }: MemberCardProps) {
  return (
    <article className="flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md">
      <div className="flex items-center gap-4">
        <img
          src={member.avatarUrl}
          alt={`Ảnh đại diện của ${member.name}`}
          width={64}
          height={64}
          className="aspect-square h-16 w-16 shrink-0 rounded-full border border-slate-200 bg-slate-100 object-cover"
        />
        <div className="min-w-0">
          <span
            className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold ring-1 ring-inset ${ROLE_BADGE_STYLES[member.role]}`}
          >
            {member.role}
          </span>
          <h3 className="mt-1 truncate text-lg font-semibold text-slate-900">
            {member.name}
          </h3>
          <p className="truncate text-xs font-medium text-slate-500">
            {member.roleTitle}
          </p>
        </div>
      </div>

      <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">
        {member.shortBio}
      </p>

      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Kỹ năng nổi bật">
        {member.skills.map((skill) => (
          <li
            key={skill}
            className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
          >
            {skill}
          </li>
        ))}
      </ul>

      <footer className="mt-6 pt-4 border-t border-slate-100">
        <button
          type="button"
          onClick={() => onSelect(member.id)}
          className="w-full cursor-pointer rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          Xem chi tiết
        </button>
      </footer>
    </article>
  );
}
