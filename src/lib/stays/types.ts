export type StaySearchParams = {
  q: string;
  types: string[];
  sources: string[];
  region: string;
  regionCluster: string;
  page: number;
  limit: number;
};

export type StayHighlight = {
  label: string;
  description: string;
};

export type StayItem = {
  id: number;
  name: string;
  type: string;
  address: string;
  region: string;
  regionCluster: string;
  source: string;
  sourceTitle: string;
  sourceUrl: string;
  sourceThumbnailUrl: string;
  mapUrl: string;
  highlights: StayHighlight[];
};

export type FacetValue = {
  value: string;
  count: number;
};

export type StayFacets = {
  types: FacetValue[];
  sources: FacetValue[];
  regionClusters: FacetValue[];
  regions: FacetValue[];
};

export type StaySearchResponse = {
  items: StayItem[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  facets: StayFacets;
};
