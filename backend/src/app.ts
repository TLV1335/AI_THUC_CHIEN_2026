import cors from "cors";
import express from "express";
import { RoleSchema } from "./schemas.js";
import { getMemberById, getTeamOverview, listMembers } from "./team-service.js";

export function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  app.get("/api/team", (req, res) => {
    const roleQuery = typeof req.query.role === "string" ? req.query.role : undefined;

    if (roleQuery && roleQuery !== "All") {
      const parsedRole = RoleSchema.safeParse(roleQuery);
      if (!parsedRole.success) {
        res.status(400).json({
          error: "Invalid role filter. Expected All, PM, BA, FE, or BE.",
        });
        return;
      }

      res.json({
        team: getTeamOverview(),
        members: listMembers(parsedRole.data),
      });
      return;
    }

    res.json({
      team: getTeamOverview(),
      members: listMembers(),
    });
  });

  app.get("/api/members/:id", (req, res) => {
    const member = getMemberById(req.params.id);
    if (!member) {
      res.status(404).json({ error: `Team member '${req.params.id}' not found.` });
      return;
    }

    res.json({ member });
  });

  return app;
}
