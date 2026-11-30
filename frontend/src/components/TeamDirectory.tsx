"use client";

import { useCallback, useEffect, useState } from "react";
import {
  MemberApiResponseSchema,
  type MemberDetail,
  type MemberSummary,
  type Role,
  TeamApiResponseSchema,
  type TeamInfo,
} from "@/lib/schemas";
import { HeroSection } from "./HeroSection";
import { MemberCard } from "./MemberCard";
import { MemberDetailDialog } from "./MemberDetailDialog";

type FilterOption = "All" | Role;
const FILTER_OPTIONS: FilterOption[] = ["All", "PM", "BA", "FE", "BE"];

export function TeamDirectory() {
  const [team, setTeam] = useState<TeamInfo | null>(null);
  const [members, setMembers] = useState<MemberSummary[]>([]);
  const [selectedRole, setSelectedRole] = useState<FilterOption>("All");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDetailLoading, setIsDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState<string | null>(null);
  const [selectedMember, setSelectedMember] = useState<MemberDetail | null>(null);

  const fetchTeam = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/team");
      if (!response.ok) {
        throw new Error(`API trả về mã lỗi ${response.status}`);
      }
      const json: unknown = await response.json();
      const parsed = TeamApiResponseSchema.safeParse(json);
      if (!parsed.success) {
        throw new Error("Dữ liệu trả về từ API không đúng định dạng.");
      }
      setTeam(parsed.data.team);
      setMembers(parsed.data.members);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Không thể tải danh sách thành viên.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchTeam();
  }, [fetchTeam]);

  const handleOpenMember = async (memberId: string) => {
    setIsDialogOpen(true);
    setIsDetailLoading(true);
    setDetailError(null);
    setSelectedMember(null);

    try {
      const response = await fetch(`/api/members/${encodeURIComponent(memberId)}`);
      if (!response.ok) {
        throw new Error("Không tìm thấy thông tin chi tiết thành viên.");
      }
      const json: unknown = await response.json();
      const parsed = MemberApiResponseSchema.safeParse(json);
      if (!parsed.success) {
        throw new Error("Dữ liệu chi tiết không hợp lệ.");
      }
      setSelectedMember(parsed.data.member);
    } catch (err) {
      setDetailError(
        err instanceof Error ? err.message : "Lỗi khi tải hồ sơ chi tiết.",
      );
    } finally {
      setIsDetailLoading(false);
    }
  };

  const visibleMembers =
    selectedRole === "All"
      ? members
      : members.filter((member) => member.role === selectedRole);

  return (
    <div className="flex min-h-dvh flex-col">
      {team && <HeroSection team={team} />}

      <main
        id="members"
        className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Đội ngũ thành viên
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Lọc nhanh theo vai trò hoặc chọn <strong>Xem chi tiết</strong> để xem
              kinh nghiệm, dự án và thông tin liên hệ.
            </p>
          </div>

          <div
            role="group"
            aria-label="Lọc theo vai trò"
            className="inline-flex flex-wrap gap-1 self-start rounded-2xl border border-slate-200 bg-slate-100 p-1 sm:self-auto"
          >
            {FILTER_OPTIONS.map((roleOption) => {
              const isActive = selectedRole === roleOption;
              return (
                <button
                  key={roleOption}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedRole(roleOption)}
                  className={`cursor-pointer rounded-xl px-4 py-1.5 text-sm font-semibold transition ${
                    isActive
                      ? "bg-white text-indigo-600 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {roleOption}
                </button>
              );
            })}
          </div>
        </div>

        {isLoading && (
          <div
            className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4"
            aria-label="Đang tải danh sách thành viên"
          >
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="h-72 animate-pulse rounded-2xl border border-slate-200 bg-white p-5"
              >
                <div className="flex items-center gap-3.5">
                  <div className="h-14 w-14 rounded-full bg-slate-200" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-10 rounded bg-slate-200" />
                    <div className="h-4 w-2/3 rounded bg-slate-200" />
                  </div>
                </div>
                <div className="mt-6 space-y-2">
                  <div className="h-3.5 w-full rounded bg-slate-200" />
                  <div className="h-3.5 w-4/5 rounded bg-slate-200" />
                </div>
              </div>
            ))}
          </div>
        )}

        {error && !isLoading && (
          <div
            role="alert"
            className="mt-8 flex flex-col items-start gap-4 rounded-2xl border border-rose-200 bg-rose-50 p-6 text-rose-900 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <h3 className="font-semibold">Không thể tải dữ liệu thành viên</h3>
              <p className="mt-1 text-sm text-rose-700">{error}</p>
            </div>
            <button
              type="button"
              onClick={() => void fetchTeam()}
              className="cursor-pointer rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-500"
            >
              Thử lại
            </button>
          </div>
        )}

        {!isLoading && !error && (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
            {visibleMembers.map((member) => (
              <MemberCard
                key={member.id}
                member={member}
                onSelect={(id) => void handleOpenMember(id)}
              />
            ))}
          </div>
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-sm text-slate-500">
        © 2026 {team?.name ?? "AI Thực Chiến 2026"} · Liên hệ hợp tác:{" "}
        <a
          href={`mailto:${team?.contactEmail ?? "leluongthang861@gmail.com"}`}
          className="font-medium text-indigo-600 hover:underline"
        >
          {team?.contactEmail ?? "leluongthang861@gmail.com"}
        </a>
      </footer>

      <MemberDetailDialog
        isOpen={isDialogOpen}
        isLoading={isDetailLoading}
        error={detailError}
        member={selectedMember}
        onClose={() => setIsDialogOpen(false)}
      />
    </div>
  );
}
