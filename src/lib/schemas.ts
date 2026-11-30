import { z } from "zod";

export const RoleSchema = z.enum(["PM", "BA", "FE", "BE"]);
export type Role = z.infer<typeof RoleSchema>;

export const FeaturedProjectSchema = z.object({
  name: z.string().min(1),
  roleInProject: z.string().min(1),
  techStack: z.array(z.string().min(1)),
});

export const ContactLinksSchema = z.object({
  email: z.string().email().optional(),
  github: z.string().url().optional(),
  linkedin: z.string().url().optional(),
});

export const MemberSummarySchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  role: RoleSchema,
  roleTitle: z.string().min(1),
  avatarUrl: z.string().url(),
  shortBio: z.string().min(1),
  skills: z.array(z.string().min(1)),
});

export const MemberDetailSchema = MemberSummarySchema.extend({
  experience: z.array(z.string().min(1)),
  featuredProjects: z.array(FeaturedProjectSchema),
  contactLinks: ContactLinksSchema,
});

export const TeamInfoSchema = z.object({
  name: z.string().min(1),
  slogan: z.string().min(1),
  description: z.string().min(1),
  contactEmail: z.string().email(),
  featuredTeamProfile: z.object({
    title: z.string().min(1),
    summary: z.string().min(1),
    repository: z.string().url(),
  }),
});

export const TeamSeedSchema = z.object({
  team: TeamInfoSchema,
  members: z.array(MemberDetailSchema).min(1),
});

export const TeamApiResponseSchema = z.object({
  team: TeamInfoSchema,
  members: z.array(MemberSummarySchema),
});

export const MemberApiResponseSchema = z.object({
  member: MemberDetailSchema,
});

export type FeaturedProject = z.infer<typeof FeaturedProjectSchema>;
export type ContactLinks = z.infer<typeof ContactLinksSchema>;
export type MemberSummary = z.infer<typeof MemberSummarySchema>;
export type MemberDetail = z.infer<typeof MemberDetailSchema>;
export type TeamInfo = z.infer<typeof TeamInfoSchema>;
export type TeamApiResponse = z.infer<typeof TeamApiResponseSchema>;
export type MemberApiResponse = z.infer<typeof MemberApiResponseSchema>;
