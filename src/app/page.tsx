import AdvocatesClient from "./AdvocatesClient";
import { Advocate } from "../types/advocate";

export default async function Home() {
  const response = await fetch("http://localhost:3000/api/advocates", {
    cache: "no-store",
  });
  const jsonResponse = await response.json();
  const advocates: Advocate[] = jsonResponse.data;

  return <AdvocatesClient initialAdvocates={advocates} />;
}
