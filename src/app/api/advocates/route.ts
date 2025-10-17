import { sql } from "drizzle-orm";
import db from "../../../db";
import { advocates } from "../../../db/schema";
import { advocateData } from "../../../db/seed/advocates";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get("page") || "1");
  const pageSize = parseInt(searchParams.get("pageSize") || "10");

  const offset = (page - 1) * pageSize;

  // Get paginated data from database
  const data = await db
    .select()
    .from(advocates)
    .limit(pageSize)
    .offset(offset);

  // Get total count from database
  const [{ count }] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(advocates);

  const total = count;
  const totalPages = Math.ceil(total / pageSize);

  return Response.json({
    data,
    pagination: {
      page,
      pageSize,
      total,
      totalPages,
      hasNext: page < totalPages,
      hasPrevious: page > 1,
    },
  });
}
