"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from "react";
import { Advocate } from "../types/advocate";
import { PaginationInfo, getAdvocates, AdvocatesFilters } from "../lib/advocates";

interface AdvocatesContextType {
  advocates: Advocate[];
  pagination: PaginationInfo;
  previousPages: Map<number, Advocate[]>;
  isLoading: boolean;
  currentFilters: AdvocatesFilters;
  allDegrees: string[];
  setAdvocates: (advocates: Advocate[]) => void;
  setPagination: (pagination: PaginationInfo) => void;
  setIsLoading: (loading: boolean) => void;
  fetchPage: (page: number, filters?: AdvocatesFilters) => Promise<void>;
  storePage: (page: number, advocates: Advocate[]) => void;
  setCurrentFilters: (filters: AdvocatesFilters) => void;
}

const AdvocatesContext = createContext<AdvocatesContextType | undefined>(
  undefined
);

interface AdvocatesProviderProps {
  children: ReactNode;
  initialAdvocates: Advocate[];
  initialPagination: PaginationInfo;
  allDegrees: string[];
}

export function AdvocatesProvider({
  children,
  initialAdvocates,
  initialPagination,
  allDegrees,
}: AdvocatesProviderProps) {
  const [advocates, setAdvocates] = useState(initialAdvocates);
  const [pagination, setPagination] = useState(initialPagination);
  const [previousPages, setPreviousPages] = useState<Map<number, Advocate[]>>(
    new Map([[initialPagination.page, initialAdvocates]])
  );
  const [isLoading, setIsLoading] = useState(false);
  const [currentFilters, setCurrentFilters] = useState<AdvocatesFilters>({});

  const storePage = useCallback((page: number, pageAdvocates: Advocate[]) => {
    setPreviousPages((prev) => {
      const newMap = new Map(prev);
      newMap.set(page, pageAdvocates);
      return newMap;
    });
  }, []);

  const fetchPage = useCallback(
    async (page: number, filters?: AdvocatesFilters) => {
      // Update filters if provided
      const filtersToUse = filters !== undefined ? filters : currentFilters;
      if (filters !== undefined) {
        setCurrentFilters(filters);
        // Clear cache when filters change
        setPreviousPages(new Map());
      }

      // Check if we already have this page cached (only if no new filters)
      const cachedPage = filters === undefined ? previousPages.get(page) : null;
      if (cachedPage) {
        setAdvocates(cachedPage);
        setPagination((prev) => ({
          ...prev,
          page,
          hasNext: page < prev.totalPages,
          hasPrevious: page > 1,
        }));
        return;
      }

      setIsLoading(true);
      try {
        const { data, pagination: newPagination } = await getAdvocates(
          page,
          pagination.pageSize,
          filtersToUse
        );
        setAdvocates(data);
        setPagination(newPagination);
        storePage(page, data);
      } catch (error) {
        console.error("Failed to fetch advocates:", error);
      } finally {
        setIsLoading(false);
      }
    },
    [pagination.pageSize, previousPages, storePage, currentFilters]
  );

  return (
    <AdvocatesContext.Provider
      value={{
        advocates,
        pagination,
        previousPages,
        isLoading,
        currentFilters,
        allDegrees,
        setAdvocates,
        setPagination,
        setIsLoading,
        fetchPage,
        storePage,
        setCurrentFilters,
      }}
    >
      {children}
    </AdvocatesContext.Provider>
  );
}

export function useAdvocates() {
  const context = useContext(AdvocatesContext);
  if (context === undefined) {
    throw new Error("useAdvocates must be used within an AdvocatesProvider");
  }
  return context;
}
