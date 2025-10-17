"use client";

import { useState, useMemo } from "react";
import SearchBar from "./SearchBar";
import LoadingSpinner from "./LoadingSpinner";
import AdvocateDetail from "./AdvocateDetail";
import Filters, { FilterState } from "./Filters";
import { AdvocatesDataTable } from "./AdvocatesDataTable";
import Pagination from "./Pagination";
import { useAdvocates } from "../contexts/AdvocatesContext";

export default function AdvocatesClient() {
  const { advocates, pagination, isLoading, fetchPage } = useAdvocates();
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState<FilterState>({
    degree: null,
    yearsOfExperienceGroup: null,
  });
  const [selectedAdvocate, setSelectedAdvocate] = useState<any | null>(null);

  const availableDegrees = useMemo(() => {
    return Array.from(new Set(advocates.map((a) => a.degree))).sort();
  }, [advocates]);

  const filteredAdvocates = useMemo(() => {
    return advocates.filter((advocate) => {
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
  }, [advocates, searchTerm, filters]);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
  };

  const handleReset = () => {
    setSearchTerm("");
    setFilters({ degree: null, yearsOfExperienceGroup: null });
  };

  const handlePageChange = async (newPage: number) => {
    await fetchPage(newPage);
  };

  if (advocates.length === 0 && !isLoading) {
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
          {isLoading ? (
            <LoadingSpinner message="advocates" />
          ) : (
            <>
              <AdvocatesDataTable
                data={filteredAdvocates}
                onRowClick={setSelectedAdvocate}
                selectedAdvocateId={selectedAdvocate?.id ?? null}
              />
              <Pagination pagination={pagination} onPageChange={handlePageChange} />
            </>
          )}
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
