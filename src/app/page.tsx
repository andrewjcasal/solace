import AdvocatesClient from "./AdvocatesClient";
import { getAdvocates, getAllDegrees } from "../lib/advocates";
import { AdvocatesProvider } from "../contexts/AdvocatesContext";

export default async function Home() {
  const { data: advocates, pagination } = await getAdvocates();
  const allDegrees = await getAllDegrees();

  return (
    <AdvocatesProvider
      initialAdvocates={advocates}
      initialPagination={pagination}
      allDegrees={allDegrees}
    >
      <AdvocatesClient />
    </AdvocatesProvider>
  );
}
