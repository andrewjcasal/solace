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

  return (
    <main style={{ margin: "24px", display: "flex", gap: "24px" }}>
      <div style={{ flex: selectedAdvocate ? "0 0 60%" : "1" }}>
        <h1 style={{ marginBottom: "24px" }}>Solace Advocates</h1>
        <SearchBar onSearch={handleSearch} onReset={handleReset} />
        <div style={{ marginTop: "24px" }}>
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
        <div style={{ flex: "0 0 40%", padding: "16px", border: "1px solid #e5e7eb", borderRadius: "8px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "16px" }}>
            <h2 style={{ fontSize: "20px", fontWeight: "600" }}>
              {selectedAdvocate.firstName} {selectedAdvocate.lastName}
            </h2>
            <button
              onClick={() => setSelectedAdvocate(null)}
              style={{ cursor: "pointer", fontSize: "20px", border: "none", background: "none" }}
            >
              ×
            </button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div>
              <strong>City:</strong> {selectedAdvocate.city}
            </div>
            <div>
              <strong>Degree:</strong> {selectedAdvocate.degree}
            </div>
            <div>
              <strong>Years of Experience:</strong> {selectedAdvocate.yearsOfExperience}
            </div>
            <div>
              <strong>Phone Number:</strong> {selectedAdvocate.phoneNumber}
            </div>
            <div>
              <strong>Specialties:</strong>
              <ul style={{ marginTop: "8px", paddingLeft: "20px" }}>
                {selectedAdvocate.specialties.map((specialty) => (
                  <li key={specialty}>{specialty}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
