"use client";

import { useState } from "react";
import AdvocateRow from "./AdvocateRow";
import SearchBar from "./SearchBar";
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
  "Specialties",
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

  const handleSearch = (searchTerm: string) => {
    console.log("filtering advocates...");
    const filtered = initialAdvocates.filter((advocate) => {
      return (
        advocate.firstName.includes(searchTerm) ||
        advocate.lastName.includes(searchTerm) ||
        advocate.city.includes(searchTerm) ||
        advocate.degree.includes(searchTerm) ||
        advocate.specialties.includes(searchTerm) ||
        advocate.yearsOfExperience.toString().includes(searchTerm)
      );
    });

    setFilteredAdvocates(filtered);
  };

  const handleReset = () => {
    console.log(initialAdvocates);
    setFilteredAdvocates(initialAdvocates);
  };

  return (
    <main style={{ margin: "24px" }}>
      <h1>Solace Advocates</h1>
      <br />
      <br />
      <SearchBar onSearch={handleSearch} onReset={handleReset} />
      <br />
      <br />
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
            <AdvocateRow key={advocate.id} advocate={advocate} />
          ))}
        </TableBody>
      </Table>
    </main>
  );
}
