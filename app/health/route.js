import { sql } from "../../lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await sql()`SELECT 1`;
    return Response.json({ status: "ok", database: "connected", time: new Date().toISOString() });
  } catch (e) {
    return Response.json({ status: "error", database: "unreachable" }, { status: 503 });
  }
}
