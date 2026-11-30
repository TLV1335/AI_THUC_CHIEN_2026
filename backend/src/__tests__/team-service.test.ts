import { describe, expect, it } from "vitest";
import { getMemberById, getTeamOverview, listMembers } from "../team-service.js";

describe("backend team-service", () => {
  it("returns team overview with contact email", () => {
    const team = getTeamOverview();
    expect(team.name).toBe("AI Thực Chiến 2026");
    expect(team.contactEmail).toBe("leluongthang861@gmail.com");
  });

  it("lists all 4 team roles (PM, BA, FE, BE)", () => {
    const members = listMembers();
    expect(members).toHaveLength(4);
    expect(members.map((m) => m.role)).toEqual(["PM", "BA", "FE", "BE"]);
  });

  it("filters members by role", () => {
    expect(listMembers("PM")).toHaveLength(1);
    expect(listMembers("FE")[0]?.role).toBe("FE");
  });

  it("returns member detail for valid id and null for unknown id", () => {
    const detail = getMemberById("be-01");
    expect(detail?.role).toBe("BE");
    expect(detail?.contactLinks.email).toBe("leluongthang861@gmail.com");
    expect(getMemberById("non-existent")).toBeNull();
  });
});
