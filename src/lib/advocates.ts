import { Advocate } from "../types/advocate";

export interface PaginationInfo {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

export interface AdvocatesResponse {
  data: Advocate[];
  pagination: PaginationInfo;
}

export async function getAdvocates(
  page: number = 1,
  pageSize: number = 10
): Promise<AdvocatesResponse> {
  const response = await fetch(
    `http://localhost:3000/api/advocates?page=${page}&pageSize=${pageSize}`,
    {
      cache: "no-store",
    }
  );
  const jsonResponse = await response.json();
  return jsonResponse;
}
