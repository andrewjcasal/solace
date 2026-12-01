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
  const { advocates, pagination, isLoading, fetchPage, allDegrees } =
    useAdvocates();
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState<FilterState>({
    degree: null,
    yearsOfExperienceGroup: null,
  });
  const [selectedAdvocate, setSelectedAdvocate] = useState<any | null>(null);

  const handleSearch = async (term: string) => {
    setSearchTerm(term);
    await fetchPage(1, {
      search: term,
      degree: filters.degree || undefined,
      yearsGroup: filters.yearsOfExperienceGroup || undefined,
    });
  };

  const handleFilterChange = async (newFilters: FilterState) => {
    setFilters(newFilters);
    await fetchPage(1, {
      search: searchTerm,
      degree: newFilters.degree || undefined,
      yearsGroup: newFilters.yearsOfExperienceGroup || undefined,
    });
  };

  const handleReset = async () => {
    setSearchTerm("");
    setFilters({ degree: null, yearsOfExperienceGroup: null });
    await fetchPage(1, {});
  };

  const handlePageChange = async (newPage: number) => {
    await fetchPage(newPage);
  };

  return (
    <main className="m-6 flex gap-6">
      <div className={selectedAdvocate ? "flex-[0_0_60%]" : "flex-1"}>
        <h1 className="mb-6">Solace Advocates</h1>
        <SearchBar onSearch={handleSearch} onReset={handleReset} />
        <div className="mt-4">
          <Filters
            availableDegrees={allDegrees}
            onFilterChange={handleFilterChange}
            currentFilters={filters}
          />
        </div>
        <div className="mt-6">
          {isLoading ? (
            <LoadingSpinner message="advocates" />
          ) : advocates.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              No advocates found. Try adjusting your search or filters.
            </div>
          ) : (
            <>
              <AdvocatesDataTable
                data={advocates}
                onRowClick={setSelectedAdvocate}
                selectedAdvocateId={selectedAdvocate?.id ?? null}
              />
              <Pagination
                pagination={pagination}
                onPageChange={handlePageChange}
              />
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
