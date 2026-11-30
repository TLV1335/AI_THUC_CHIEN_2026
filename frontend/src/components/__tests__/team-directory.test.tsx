import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { TeamDirectory } from "../TeamDirectory";

const mockSeedData = {
  team: {
    name: "AI_THUC_CHIEN_2026",
    slogan: "Build fast, ship clean",
    description: "Đội ngũ 4 thành viên (PM, BA, FE, BE).",
    contactEmail: "leluongthang861@gmail.com",
    featuredTeamProfile: {
      title: "Website giới thiệu Team",
      summary: "Nền tảng giới thiệu tổng quan năng lực đội ngũ.",
      repository: "https://github.com/TLV1335/AI_THUC_CHIEN_2026",
    },
  },
  members: [
    {
      id: "pm-01",
      name: "Lê Lương Thắng",
      role: "PM" as const,
      roleTitle: "Product / Project Manager",
      avatarUrl: "https://api.dicebear.com/9.x/avataaars/svg?seed=PM-Thang",
      shortBio: "Định hướng sản phẩm và điều phối tiến độ.",
      skills: ["Product Strategy", "Agile"],
      experience: ["Điều phối vòng đời SDLC cho dự án Team Website."],
      featuredProjects: [
        {
          name: "Website giới thiệu Team",
          roleInProject: "Chốt phạm vi MVP",
          techStack: ["GitHub Projects"],
        },
      ],
      contactLinks: { email: "leluongthang861@gmail.com" },
    },
    {
      id: "ba-01",
      name: "Nguyễn Minh Anh",
      role: "BA" as const,
      roleTitle: "Business Analyst",
      avatarUrl: "https://api.dicebear.com/9.x/avataaars/svg?seed=BA-MinhAnh",
      shortBio: "Phân tích nghiệp vụ và chuẩn hóa AC.",
      skills: ["SRS", "User Stories"],
    },
    {
      id: "fe-01",
      name: "Trần Quốc Bảo",
      role: "FE" as const,
      roleTitle: "Frontend Developer",
      avatarUrl: "https://api.dicebear.com/9.x/avataaars/svg?seed=FE-QuocBao",
      shortBio: "Xây dựng giao diện responsive.",
      skills: ["Next.js", "TypeScript"],
    },
    {
      id: "be-01",
      name: "Phạm Hoàng Nam",
      role: "BE" as const,
      roleTitle: "Backend Developer",
      avatarUrl: "https://api.dicebear.com/9.x/avataaars/svg?seed=BE-HoangNam",
      shortBio: "Thiết kế dữ liệu và REST API.",
      skills: ["Express", "Zod"],
    },
  ],
};

describe("TeamDirectory", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    HTMLDialogElement.prototype.showModal = vi.fn(function (this: HTMLDialogElement) {
      this.setAttribute("open", "");
    });
    HTMLDialogElement.prototype.close = vi.fn(function (this: HTMLDialogElement) {
      this.removeAttribute("open");
      this.dispatchEvent(new Event("close"));
    });
  });

  it("renders loading state, then displays hero, 4 members, and filters by role", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          team: mockSeedData.team,
          members: mockSeedData.members,
        }),
      }),
    );

    render(<TeamDirectory />);
    expect(screen.getByLabelText("Đang tải danh sách thành viên")).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText("Lê Lương Thắng")).toBeInTheDocument();
    });

    expect(screen.getByText("Nguyễn Minh Anh")).toBeInTheDocument();
    expect(screen.getByText("Trần Quốc Bảo")).toBeInTheDocument();
    expect(screen.getByText("Phạm Hoàng Nam")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "FE" }));
    expect(screen.getByText("Trần Quốc Bảo")).toBeInTheDocument();
    expect(screen.queryByText("Lê Lương Thắng")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "All" }));
    expect(screen.getByText("Lê Lương Thắng")).toBeInTheDocument();
  });

  it("shows friendly error banner and retries on API failure", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({ ok: false, status: 500 })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          team: mockSeedData.team,
          members: mockSeedData.members,
        }),
      });
    vi.stubGlobal("fetch", fetchMock);

    render(<TeamDirectory />);

    await waitFor(() => {
      expect(screen.getByRole("alert")).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: "Thử lại" }));
    await waitFor(() => {
      expect(screen.getByText("Lê Lương Thắng")).toBeInTheDocument();
    });
  });

  it("opens member detail dialog when clicking Xem chi tiết", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          team: mockSeedData.team,
          members: mockSeedData.members,
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          member: mockSeedData.members[0],
        }),
      });
    vi.stubGlobal("fetch", fetchMock);

    render(<TeamDirectory />);
    await waitFor(() => {
      expect(screen.getAllByRole("button", { name: "Xem chi tiết" })).toHaveLength(4);
    });

    const buttons = screen.getAllByRole("button", { name: "Xem chi tiết" });
    fireEvent.click(buttons[0]!);

    await waitFor(() => {
      expect(screen.getByText("Kinh nghiệm nổi bật")).toBeInTheDocument();
    });
  });
});
