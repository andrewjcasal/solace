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

export interface AdvocatesFilters {
  search?: string;
  degree?: string;
  yearsGroup?: string;
}

export async function getAdvocates(
  page: number = 1,
  pageSize: number = 10,
  filters?: AdvocatesFilters
): Promise<AdvocatesResponse> {
  const params = new URLSearchParams({
    page: page.toString(),
    pageSize: pageSize.toString(),
  });

  if (filters?.search) params.append("search", filters.search);
  if (filters?.degree) params.append("degree", filters.degree);
  if (filters?.yearsGroup) params.append("yearsGroup", filters.yearsGroup);

  const response = await fetch(
    `http://localhost:3000/api/advocates?${params.toString()}`,
    {
      cache: "no-store",
    }
  );
  const jsonResponse = await response.json();
  return jsonResponse;
}

export async function getAllDegrees() {
  const response = await fetch("http://localhost:3000/api/advocates/degrees", {
    cache: "no-store",
  });
  const data = await response.json();
  return data.degrees;
}