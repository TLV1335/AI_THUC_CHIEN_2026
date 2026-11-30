import { NextRequest, NextResponse } from "next/server";
import { RoleSchema } from "@/lib/schemas";
import { getTeamOverview, listMembers } from "@/lib/team-service";

/**
 * GET /api/team?role=PM|BA|FE|BE
 * Returns team overview and member summaries.
 */
export function GET(request: NextRequest) {
  const roleParam = request.nextUrl.searchParams.get("role");

  if (roleParam && roleParam !== "All") {
    const parsedRole = RoleSchema.safeParse(roleParam);
    if (!parsedRole.success) {
      return NextResponse.json(
        { error: "Invalid role filter. Expected All, PM, BA, FE, or BE." },
        { status: 400 },
      );
    }

    return NextResponse.json({
      team: getTeamOverview(),
      members: listMembers(parsedRole.data),
    });
  }

  return NextResponse.json({
    team: getTeamOverview(),
    members: listMembers(),
  });
}
