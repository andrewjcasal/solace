"use client";

import { useState, useMemo } from "react";
import SearchBar from "./SearchBar";
import LoadingSpinner from "./LoadingSpinner";
import AdvocateDetail from "./AdvocateDetail";
import Filters, { FilterState } from "./Filters";
import { AdvocatesDataTable } from "./AdvocatesDataTable";
import { Advocate } from "../types/advocate";

export default function AdvocatesClient({
  initialAdvocates,
}: {
  initialAdvocates: Advocate[];
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState<FilterState>({
    degree: null,
    yearsOfExperienceGroup: null,
  });
  const [selectedAdvocate, setSelectedAdvocate] = useState<Advocate | null>(
    null
  );

  const availableDegrees = useMemo(() => {
    return Array.from(new Set(initialAdvocates.map((a) => a.degree))).sort();
  }, [initialAdvocates]);

  const filteredAdvocates = useMemo(() => {
    return initialAdvocates.filter((advocate) => {
      // Apply search filter
      const searchLower = searchTerm.toLowerCase();
      const fullName = `${advocate.firstName} ${advocate.lastName}`.toLowerCase();
      const matchesSearch =
        !searchTerm ||
        fullName.includes(searchLower) ||
        advocate.firstName.toLowerCase().includes(searchLower) ||
        advocate.lastName.toLowerCase().includes(searchLower) ||
        advocate.city.toLowerCase().includes(searchLower) ||
        advocate.degree.toLowerCase().includes(searchLower) ||
        advocate.specialties.some((s) => s.toLowerCase().includes(searchLower)) ||
        advocate.yearsOfExperience.toString().includes(searchLower);

      // Apply degree filter
      const matchesDegree = !filters.degree || advocate.degree === filters.degree;

      // Apply years of experience filter
      let matchesYears = true;
      if (filters.yearsOfExperienceGroup) {
        const years = advocate.yearsOfExperience;
        if (filters.yearsOfExperienceGroup === "3-6") {
          matchesYears = years >= 3 && years <= 6;
        } else if (filters.yearsOfExperienceGroup === "7-10") {
          matchesYears = years >= 7 && years <= 10;
        } else if (filters.yearsOfExperienceGroup === "11+") {
          matchesYears = years >= 11;
        }
      }

      return matchesSearch && matchesDegree && matchesYears;
    });
  }, [initialAdvocates, searchTerm, filters]);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
  };

  const handleReset = () => {
    setSearchTerm("");
    setFilters({ degree: null, yearsOfExperienceGroup: null });
  };

  if (initialAdvocates.length === 0) {
    return <LoadingSpinner message="advocates" />;
  }

  return (
    <main className="m-6 flex gap-6">
      <div className={selectedAdvocate ? "flex-[0_0_60%]" : "flex-1"}>
        <h1 className="mb-6">Solace Advocates</h1>
        <SearchBar onSearch={handleSearch} onReset={handleReset} />
        <div className="mt-4">
          <Filters
            availableDegrees={availableDegrees}
            onFilterChange={setFilters}
            currentFilters={filters}
          />
        </div>
        <div className="mt-6">
          <AdvocatesDataTable
            data={filteredAdvocates}
            onRowClick={setSelectedAdvocate}
            selectedAdvocateId={selectedAdvocate?.id ?? null}
          />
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
