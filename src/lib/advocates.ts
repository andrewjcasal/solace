import { Advocate } from "../types/advocate";

export async function getAdvocates(): Promise<Advocate[]> {
  const response = await fetch("http://localhost:3000/api/advocates", {
    cache: "no-store",
  });
  const jsonResponse = await response.json();
  return jsonResponse.data;
}
