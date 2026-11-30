import { NextResponse } from "next/server";
import { getMemberById } from "@/lib/team-service";

/**
 * GET /api/members/:id
 * Returns full profile details for a single team member.
 */
export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const member = getMemberById(id);

  if (!member) {
    return NextResponse.json(
      { error: `Team member '${id}' not found.` },
      { status: 404 },
    );
  }

  return NextResponse.json({ member });
}
