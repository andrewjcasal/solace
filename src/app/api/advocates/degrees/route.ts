import db from "../../../../db";
import { advocates } from "../../../../db/schema";

export async function GET() {
  // Get all unique degrees from database
  const degrees = await db
    .selectDistinct({ degree: advocates.degree })
    .from(advocates)
    .orderBy(advocates.degree);

  return Response.json({
    degrees: degrees.map((d) => d.degree),
  });
}
