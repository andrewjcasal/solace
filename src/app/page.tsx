import AdvocatesClient from "./AdvocatesClient";
import { getAdvocates } from "../lib/advocates";
import { AdvocatesProvider } from "../contexts/AdvocatesContext";

export default async function Home() {
  const { data: advocates, pagination } = await getAdvocates();

  return (
    <AdvocatesProvider
      initialAdvocates={advocates}
      initialPagination={pagination}
    >
      <AdvocatesClient />
    </AdvocatesProvider>
  );
}
