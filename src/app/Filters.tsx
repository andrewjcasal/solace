"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export interface FilterState {
  degree: string | null;
  yearsOfExperienceGroup: string | null;
}

interface FiltersProps {
  availableDegrees: string[];
  onFilterChange: (filters: FilterState) => void;
  currentFilters: FilterState;
}

const yearsGroups = [
  { label: "3-6 years", value: "3-6" },
  { label: "7-10 years", value: "7-10" },
  { label: "11+ years", value: "11+" },
];

export default function Filters({
  availableDegrees,
  onFilterChange,
  currentFilters,
}: FiltersProps) {
  const handleDegreeChange = (value: string) => {
    onFilterChange({
      ...currentFilters,
      degree: value === "all" ? null : value,
    });
  };

  const handleYearsChange = (value: string) => {
    onFilterChange({
      ...currentFilters,
      yearsOfExperienceGroup: value === "all" ? null : value,
    });
  };

  return (
    <div className="flex gap-4 items-center">
      <div className="flex items-center gap-2">
        <label className="font-medium text-sm">Degree:</label>
        <Select
          value={currentFilters.degree || "all"}
          onValueChange={handleDegreeChange}
        >
          <SelectTrigger className="w-48">
            <SelectValue placeholder="All Degrees" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Degrees</SelectItem>
            {availableDegrees.map((degree) => (
              <SelectItem key={degree} value={degree}>
                {degree}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-2">
        <label className="font-medium text-sm">Years of Experience:</label>
        <Select
          value={currentFilters.yearsOfExperienceGroup || "all"}
          onValueChange={handleYearsChange}
        >
          <SelectTrigger className="w-48">
            <SelectValue placeholder="All Experience" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Experience</SelectItem>
            {yearsGroups.map((group) => (
              <SelectItem key={group.value} value={group.value}>
                {group.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
