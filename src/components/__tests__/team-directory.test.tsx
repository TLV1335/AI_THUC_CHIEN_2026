import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import seedData from "@/data/team-members.json";
import { TeamDirectory } from "../TeamDirectory";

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
          team: seedData.team,
          members: seedData.members.map(
            ({ id, name, role, roleTitle, avatarUrl, shortBio, skills }) => ({
              id,
              name,
              role,
              roleTitle,
              avatarUrl,
              shortBio,
              skills,
            }),
          ),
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

    // Filter by FE
    fireEvent.click(screen.getByRole("button", { name: "FE" }));
    expect(screen.getByText("Trần Quốc Bảo")).toBeInTheDocument();
    expect(screen.queryByText("Lê Lương Thắng")).not.toBeInTheDocument();

    // Reset to All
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
          team: seedData.team,
          members: seedData.members,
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
          team: seedData.team,
          members: seedData.members,
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          member: seedData.members[0],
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
