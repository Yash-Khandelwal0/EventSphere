import { useMemo } from "react";
import { useSearchParams } from "react-router";

export function useEventFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const isPaidParam = searchParams.get("isPaid");
  const filters = useMemo(() => {
    return {
      format: searchParams.get("format") || "",
      isPaid:
        isPaidParam === "true" ? true : isPaidParam === "false" ? false : "",
      category: searchParams.get("category") || "",
      search: searchParams.get("search") || "",
      city: searchParams.get("city") || "All"
    };
  }, [searchParams]);

  function updateParams(update) {
    const params = new URLSearchParams(searchParams);
    Object.entries(update).forEach(([key, val]) => {
      if (val !== undefined && val !== "" && val !== null) {
        params.set(key, val);
      } else {
        params.delete(key);
      }
    });
    setSearchParams(params);
  }

  function apiQueryString() {
    const params = new URLSearchParams();
    if (filters.format) {
      params.set("format", filters.format);
    }

    if (filters.isPaid !== "" && filters.isPaid !== null) {
      params.set("isPaid", String(filters.isPaid));
    }

    if (filters.category) {
      params.set("category", filters.category);
    }

    if (filters.search) {
      params.set("search", filters.search);
    }

    if (filters.city) {
      params.set("city", filters.city);
    }
    return params.toString();
  }

  return {
    apiQueryString,
    updateParams,
    searchParams,
    filters,
  };
}
