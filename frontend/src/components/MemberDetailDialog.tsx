"use client";

import { useEffect, useRef } from "react";
import type { MemberDetail } from "@/lib/schemas";

interface MemberDetailDialogProps {
  isOpen: boolean;
  isLoading: boolean;
  error: string | null;
  member: MemberDetail | null;
  onClose: () => void;
}

export function MemberDetailDialog({
  isOpen,
  isLoading,
  error,
  member,
  onClose,
}: MemberDetailDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
      }
    } else if (!isOpen && dialog.open) {
      if (typeof dialog.close === "function") {
        dialog.close();
      } else {
        dialog.removeAttribute("open");
      }
    }
  }, [isOpen]);

  // Fallback light-dismiss for browsers without native closedby="any" support
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="member-dialog-title"
      onClose={onClose}
      className="m-auto w-[calc(100%-2rem)] max-w-2xl rounded-2xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl"
    >
      <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-6 py-4">
        <h1 id="member-dialog-title" className="text-lg font-bold text-slate-900 sm:text-xl">
          {member ? `${member.name} · ${member.role}` : "Hồ sơ thành viên"}
        </h1>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Đóng hồ sơ"
          className="cursor-pointer rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
        >
          Đóng
        </button>
      </div>

      <div className="dialog-scroll-body max-h-[75dvh] overflow-y-auto px-6 py-5">
        {isLoading && (
          <div className="space-y-3 py-4" aria-live="polite">
            <div className="h-5 w-1/2 animate-pulse rounded bg-slate-200" />
            <div className="h-4 w-full animate-pulse rounded bg-slate-200" />
            <div className="h-4 w-5/6 animate-pulse rounded bg-slate-200" />
          </div>
        )}

        {error && !isLoading && (
          <p className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
            {error}
          </p>
        )}

        {member && !isLoading && !error && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-4">
              <img
                src={member.avatarUrl}
                alt={`Ảnh đại diện của ${member.name}`}
                width={68}
                height={68}
                className="aspect-square h-17 w-17 rounded-full border border-slate-200 bg-slate-100 object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-indigo-600">
                  {member.roleTitle}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  {member.shortBio}
                </p>
              </div>
            </div>

            <section>
              <h2 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                Kinh nghiệm nổi bật
              </h2>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700">
                {member.experience.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            {member.featuredProjects.length > 0 && (
              <section>
                <h2 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                  Dự án tiêu biểu
                </h2>
                <div className="mt-2.5 space-y-3">
                  {member.featuredProjects.map((project) => (
                    <div
                      key={project.name}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                    >
                      <h3 className="font-semibold text-slate-900">
                        {project.name}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">
                        {project.roleInProject}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-white px-2 py-0.5 text-xs font-medium text-slate-700 ring-1 ring-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section>
              <h2 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                Liên hệ hợp tác
              </h2>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {member.contactLinks.email && (
                  <a
                    href={`mailto:${member.contactLinks.email}`}
                    className="inline-flex items-center rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
                  >
                    Email: {member.contactLinks.email}
                  </a>
                )}
                {member.contactLinks.linkedin && (
                  <a
                    href={member.contactLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    LinkedIn ↗
                  </a>
                )}
                {member.contactLinks.github && (
                  <a
                    href={member.contactLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    GitHub ↗
                  </a>
                )}
              </div>
            </section>
          </div>
        )}
      </div>
    </dialog>
  );
}
