import { sql, or, and, like, eq, gte, lte } from "drizzle-orm";
import db from "../../../db";
import { advocates } from "../../../db/schema";
import { advocateData } from "../../../db/seed/advocates";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get("page") || "1");
  const pageSize = parseInt(searchParams.get("pageSize") || "10");
  const search = searchParams.get("search") || "";
  const degree = searchParams.get("degree") || "";
  const yearsGroup = searchParams.get("yearsGroup") || "";

  const offset = (page - 1) * pageSize;

  // Build where conditions
  const conditions = [];

  // Search filter
  if (search) {
    const searchLower = `%${search.toLowerCase()}%`;
    conditions.push(
      or(
        sql`LOWER(${advocates.firstName}) LIKE ${searchLower}`,
        sql`LOWER(${advocates.lastName}) LIKE ${searchLower}`,
        sql`LOWER(${advocates.city}) LIKE ${searchLower}`,
        sql`LOWER(${advocates.degree}) LIKE ${searchLower}`,
        sql`CAST(${advocates.yearsOfExperience} AS TEXT) LIKE ${searchLower}`
      )
    );
  }

  // Degree filter
  if (degree) {
    conditions.push(eq(advocates.degree, degree));
  }

  // Years of experience filter
  if (yearsGroup === "3-6") {
    conditions.push(and(gte(advocates.yearsOfExperience, 3), lte(advocates.yearsOfExperience, 6)));
  } else if (yearsGroup === "7-10") {
    conditions.push(and(gte(advocates.yearsOfExperience, 7), lte(advocates.yearsOfExperience, 10)));
  } else if (yearsGroup === "11+") {
    conditions.push(gte(advocates.yearsOfExperience, 11));
  }

  // Build query with conditions
  const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

  // Get paginated data from database
  const data = await db
    .select()
    .from(advocates)
    .where(whereClause)
    .limit(pageSize)
    .offset(offset);

  // Get total count from database with filters
  const [{ count }] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(advocates)
    .where(whereClause);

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
