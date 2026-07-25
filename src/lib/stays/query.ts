import { STAYS } from "@/data/stays";
import type {
  FacetValue,
  StayItem,
  StaySearchParams,
  StaySearchResponse,
} from "./types";

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 100;

export function normalizeStaySearchParams(
  params: URLSearchParams,
): StaySearchParams {
  return {
    q: normalizeText(params.get("q")),
    types: normalizeMultiValue(params, "type"),
    sources: normalizeMultiValue(params, "source"),
    region: normalizeText(params.get("region")),
    regionCluster: normalizeText(params.get("regionCluster")),
    page: normalizePositiveInteger(params.get("page"), DEFAULT_PAGE),
    limit: Math.min(
      normalizePositiveInteger(params.get("limit"), DEFAULT_LIMIT),
      MAX_LIMIT,
    ),
  };
}

export function searchStays(params: StaySearchParams): StaySearchResponse {
  const filteredItems = filterStays(STAYS, params);
  const total = filteredItems.length;
  const totalPages = total > 0 ? Math.ceil(total / params.limit) : 0;
  const page = Math.min(params.page, Math.max(totalPages, 1));
  const offset = (page - 1) * params.limit;

  return {
    items: filteredItems.slice(offset, offset + params.limit),
    page,
    limit: params.limit,
    total,
    totalPages,
    facets: {
      types: countFacet(
        filterStays(STAYS, { ...params, types: [] }).map((stay) => stay.type),
      ),
      sources: countFacet(
        filterStays(STAYS, { ...params, sources: [] }).map(
          (stay) => stay.source,
        ),
      ),
      regionClusters: countFacet(
        filterStays(STAYS, {
          ...params,
          region: "",
          regionCluster: "",
        }).map((stay) => stay.regionCluster),
      ),
      regions: countFacet(
        filterStays(STAYS, { ...params, region: "" }).map(
          (stay) => stay.region,
        ),
      ),
    },
  };
}

function filterStays(items: StayItem[], params: StaySearchParams) {
  const query = params.q.toLocaleLowerCase("ko-KR");

  return items.filter((stay) => {
    if (params.types.length > 0 && !params.types.includes(stay.type)) {
      return false;
    }
    if (params.sources.length > 0 && !params.sources.includes(stay.source)) {
      return false;
    }
    if (params.region && stay.region !== params.region) {
      return false;
    }
    if (params.regionCluster && stay.regionCluster !== params.regionCluster) {
      return false;
    }
    if (!query) {
      return true;
    }

    return [
      stay.name,
      stay.type,
      stay.address,
      stay.region,
      stay.regionCluster,
      stay.source,
      stay.sourceTitle,
      ...stay.highlights.flatMap((highlight) => [
        highlight.label,
        highlight.description,
      ]),
    ]
      .join(" ")
      .toLocaleLowerCase("ko-KR")
      .includes(query);
  });
}

function countFacet(values: string[]): FacetValue[] {
  const counts = new Map<string, number>();

  for (const value of values) {
    const key = value.trim();
    if (key) counts.set(key, (counts.get(key) || 0) + 1);
  }

  return Array.from(counts.entries())
    .map(([value, count]) => ({ value, count }))
    .sort((a, b) => b.count - a.count || a.value.localeCompare(b.value, "ko-KR"));
}

function normalizeMultiValue(params: URLSearchParams, key: string) {
  return Array.from(
    new Set(
      params
        .getAll(key)
        .flatMap((value) => value.split(","))
        .map(normalizeText)
        .filter(Boolean),
    ),
  );
}

function normalizeText(value: string | null) {
  return (value || "").replace(/\s+/g, " ").trim();
}

function normalizePositiveInteger(value: string | null, fallback: number) {
  if (!value) return fallback;
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}
