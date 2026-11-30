import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  type MemberDetail,
  type MemberSummary,
  type Role,
  type TeamInfo,
  TeamSeedSchema,
} from "./schemas.js";

const currentDir = dirname(fileURLToPath(import.meta.url));
const seedPath = join(currentDir, "data", "team-members.json");
const rawSeed: unknown = JSON.parse(readFileSync(seedPath, "utf-8"));
const parsedSeed = TeamSeedSchema.parse(rawSeed);

/**
 * Returns high-level team metadata and featured profile.
 */
export function getTeamOverview(): TeamInfo {
  return parsedSeed.team;
}

/**
 * Lists member summaries, optionally filtered by role.
 */
export function listMembers(role?: Role): MemberSummary[] {
  const members = role
    ? parsedSeed.members.filter((member) => member.role === role)
    : parsedSeed.members;

  return members.map(({ id, name, role: memberRole, roleTitle, avatarUrl, shortBio, skills }) => ({
    id,
    name,
    role: memberRole,
    roleTitle,
    avatarUrl,
    shortBio,
    skills,
  }));
}

/**
 * Finds a full member profile by ID, or returns null when absent.
 */
export function getMemberById(id: string): MemberDetail | null {
  return parsedSeed.members.find((member) => member.id === id) ?? null;
}
