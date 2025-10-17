"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from "react";
import { Advocate } from "../types/advocate";
import { PaginationInfo, getAdvocates } from "../lib/advocates";

interface AdvocatesContextType {
  advocates: Advocate[];
  pagination: PaginationInfo;
  previousPages: Map<number, Advocate[]>;
  isLoading: boolean;
  setAdvocates: (advocates: Advocate[]) => void;
  setPagination: (pagination: PaginationInfo) => void;
  setIsLoading: (loading: boolean) => void;
  fetchPage: (page: number) => Promise<void>;
  storePage: (page: number, advocates: Advocate[]) => void;
}

const AdvocatesContext = createContext<AdvocatesContextType | undefined>(
  undefined
);

interface AdvocatesProviderProps {
  children: ReactNode;
  initialAdvocates: Advocate[];
  initialPagination: PaginationInfo;
}

export function AdvocatesProvider({
  children,
  initialAdvocates,
  initialPagination,
}: AdvocatesProviderProps) {
  const [advocates, setAdvocates] = useState(initialAdvocates);
  const [pagination, setPagination] = useState(initialPagination);
  const [previousPages, setPreviousPages] = useState<Map<number, Advocate[]>>(
    new Map([[initialPagination.page, initialAdvocates]])
  );
  const [isLoading, setIsLoading] = useState(false);

  const storePage = useCallback((page: number, pageAdvocates: Advocate[]) => {
    setPreviousPages((prev) => {
      const newMap = new Map(prev);
      newMap.set(page, pageAdvocates);
      return newMap;
    });
  }, []);

  const fetchPage = useCallback(
    async (page: number) => {
      // Check if we already have this page cached
      const cachedPage = previousPages.get(page);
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
          pagination.pageSize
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
    [pagination.pageSize, previousPages, storePage]
  );

  return (
    <AdvocatesContext.Provider
      value={{
        advocates,
        pagination,
        previousPages,
        isLoading,
        setAdvocates,
        setPagination,
        setIsLoading,
        fetchPage,
        storePage,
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
