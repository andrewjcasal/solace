import AdvocatesClient from "./AdvocatesClient";
import { getAdvocates } from "../lib/advocates";

export default async function Home() {
  const advocates = await getAdvocates();

  return <AdvocatesClient initialAdvocates={advocates} />;
}
