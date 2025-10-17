"use client";

import { useState } from "react";
import AdvocateRow from "./AdvocateRow";
import SearchBar from "./SearchBar";
import LoadingSpinner from "./LoadingSpinner";
import AdvocateDetail from "./AdvocateDetail";
import { Advocate } from "../types/advocate";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const columns = [
  "First Name",
  "Last Name",
  "City",
  "Degree",
  "Years of Experience",
  "Phone Number",
];

export default function AdvocatesClient({
  initialAdvocates,
}: {
  initialAdvocates: Advocate[];
}) {
  const [filteredAdvocates, setFilteredAdvocates] =
    useState<Advocate[]>(initialAdvocates);
  const [selectedAdvocate, setSelectedAdvocate] = useState<Advocate | null>(
    null
  );

  const handleSearch = (searchTerm: string) => {
    console.log("filtering advocates...");
    const searchLower = searchTerm.toLowerCase();
    const filtered = initialAdvocates.filter((advocate) => {
      const fullName = `${advocate.firstName} ${advocate.lastName}`.toLowerCase();
      return (
        fullName.includes(searchLower) ||
        advocate.firstName.toLowerCase().includes(searchLower) ||
        advocate.lastName.toLowerCase().includes(searchLower) ||
        advocate.city.toLowerCase().includes(searchLower) ||
        advocate.degree.toLowerCase().includes(searchLower) ||
        advocate.specialties.some((s) => s.toLowerCase().includes(searchLower)) ||
        advocate.yearsOfExperience.toString().includes(searchLower)
      );
    });

    setFilteredAdvocates(filtered);
  };

  const handleReset = () => {
    console.log(initialAdvocates);
    setFilteredAdvocates(initialAdvocates);
  };

  if (initialAdvocates.length === 0) {
    return <LoadingSpinner message="advocates" />;
  }

  return (
    <main className="m-6 flex gap-6">
      <div className={selectedAdvocate ? "flex-[0_0_60%]" : "flex-1"}>
        <h1 className="mb-6">Solace Advocates</h1>
        <SearchBar onSearch={handleSearch} onReset={handleReset} />
        <div className="mt-6">
          <Table>
            <TableHeader>
              <TableRow>
                {columns.map((column) => (
                  <TableHead key={column}>{column}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAdvocates.map((advocate) => (
                <AdvocateRow
                  key={advocate.id}
                  advocate={advocate}
                  isSelected={selectedAdvocate?.id === advocate.id}
                  onClick={() => setSelectedAdvocate(advocate)}
                />
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
      {selectedAdvocate && (
        <AdvocateDetail
          advocate={selectedAdvocate}
          onClose={() => setSelectedAdvocate(null)}
        />
      )}
    </main>
  );
}
