import {
  normalizeStaySearchParams,
  searchStays,
} from "@/lib/stays/query";
import Image from "next/image";
import Link from "next/link";
import type {
  FacetValue,
  StayItem,
  StaySearchParams,
} from "@/lib/stays/types";

type PageSearchParams = Record<string, string | string[] | undefined>;

const PAGE_SIZE = 20;

export default async function Home({
  searchParams,
}: {
  searchParams?: Promise<PageSearchParams>;
}) {
  const rawSearchParams = await searchParams;
  const urlParams = toUrlSearchParams(rawSearchParams);
  urlParams.set("limit", String(PAGE_SIZE));

  const params = normalizeStaySearchParams(urlParams);
  const result = searchStays(params);

  return (
    <main>
      <header className="page-header">
        <p className="muted">{result.total.toLocaleString("ko-KR")}곳</p>
        <h1>스테이 탐색</h1>
      </header>

      <SearchForm params={params} />
      <ActiveFilters params={params} searchParams={rawSearchParams} />

      <div className="explorer-layout">
        <aside className="facet-panel" aria-label="탐색 조건">
          <div className="facet-groups">
            <FacetGroup
              label="유형"
              values={result.facets.types}
              activeValues={params.types}
              hrefFor={(value) =>
                hrefWithToggledValue(rawSearchParams, "type", value)
              }
              multi
            />
            <RegionFacetGroup
              regionClusters={result.facets.regionClusters}
              regions={result.facets.regions}
              activeRegionCluster={params.regionCluster}
              activeRegion={params.region}
              hrefForRegionCluster={(value) =>
                hrefWith(rawSearchParams, {
                  regionCluster: value,
                  region: "",
                  page: "",
                })
              }
              hrefForRegion={(value) =>
                hrefWith(rawSearchParams, { region: value, page: "" })
              }
            />
            <FacetGroup
              label="채널"
              values={result.facets.sources}
              activeValues={params.sources}
              hrefFor={(value) =>
                hrefWithToggledValue(rawSearchParams, "source", value)
              }
              multi
            />
          </div>
        </aside>

        <section className="results-panel" aria-labelledby="results-heading">
          <div className="results-header">
            <h2 id="results-heading" className="visually-hidden">
              숙소 목록
            </h2>
            <p>{getResultSummary(result.total, params)}</p>
          </div>

          {result.items.length > 0 ? (
            <ol className="place-list">
              {result.items.map((stay, index) => (
                <li key={stay.id}>
                  <StayCard stay={stay} priority={index === 0} />
                </li>
              ))}
            </ol>
          ) : (
            <p className="empty-state">조건에 맞는 숙소가 없습니다.</p>
          )}

          <Pagination
            page={result.page}
            totalPages={result.totalPages}
            searchParams={rawSearchParams}
          />
        </section>
      </div>
    </main>
  );
}

function StayCard({
  stay,
  priority,
}: {
  stay: StayItem;
  priority: boolean;
}) {
  return (
    <article className="place-card">
      <div className="place-summary">
        <div className="place-info">
          <h3>{stay.name}</h3>
          <a
            className="video-link"
            href={stay.sourceUrl}
            target="_blank"
            rel="noreferrer"
          >
            <span>{stay.sourceTitle}</span>
            <span aria-hidden="true">↗</span>
          </a>
          <p className="source-meta">{stay.source}</p>
          <p className="place-address">
            <a
              className="address-map-link"
              href={stay.mapUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${stay.address} 지도에서 보기`}
              title={stay.address}
            >
              <span>{stay.address}</span>
              <span className="map-link-label">
                지도
                <span aria-hidden="true">↗</span>
              </span>
            </a>
          </p>
        </div>

        <a
          className="video-thumbnail-link"
          href={stay.sourceUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`영상 보기: ${stay.sourceTitle}`}
        >
          <Image
            src={stay.sourceThumbnailUrl}
            alt=""
            width={480}
            height={270}
            priority={priority}
          />
        </a>
      </div>

      <section className="highlights-section" aria-label="숙소 특징">
        <ol className="highlight-list">
          {stay.highlights.map((highlight, index) => (
            <li key={highlight.label}>
              <span className="highlight-rank" aria-hidden="true">
                {index + 1}
              </span>
              <div className="highlight-body">
                <strong>{highlight.label}</strong>
                <p>{highlight.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}

function SearchForm({ params }: { params: StaySearchParams }) {
  return (
    <form className="search-form" action="/" role="search">
      {params.regionCluster ? (
        <input
          type="hidden"
          name="regionCluster"
          value={params.regionCluster}
        />
      ) : null}
      {params.region ? (
        <input type="hidden" name="region" value={params.region} />
      ) : null}
      {params.types.map((type) => (
        <input key={type} type="hidden" name="type" value={type} />
      ))}
      {params.sources.map((source) => (
        <input key={source} type="hidden" name="source" value={source} />
      ))}
      <label className="visually-hidden" htmlFor="stay-search">
        숙소 검색
      </label>
      <input
        id="stay-search"
        type="search"
        name="q"
        defaultValue={params.q}
        placeholder="숙소명, 지역, 유형, 채널"
        autoComplete="off"
      />
      <button type="submit">검색</button>
    </form>
  );
}

function ActiveFilters({
  params,
  searchParams,
}: {
  params: StaySearchParams;
  searchParams: PageSearchParams | undefined;
}) {
  const filters = getActiveFilters(params, searchParams);

  if (filters.length === 0) {
    return null;
  }

  return (
    <nav className="active-filters" aria-label="선택한 조건">
      {filters.map((filter) => (
        <a
          key={`${filter.label}:${filter.value}`}
          href={filter.href}
          aria-label={`${filter.label} ${filter.value} 제거`}
        >
          <span>{filter.value}</span>
          <b aria-hidden="true">x</b>
        </a>
      ))}
      <Link className="clear-all" href="/" aria-label="모든 조건 제거">
        초기화
      </Link>
    </nav>
  );
}

function FacetGroup({
  label,
  values,
  activeValues,
  hrefFor,
  multi = false,
}: {
  label: string;
  values: FacetValue[];
  activeValues: string[];
  hrefFor: (value: string) => string;
  multi?: boolean;
}) {
  const activeCount = values.filter((facet) =>
    activeValues.includes(facet.value),
  ).length;

  return (
    <details className="facet-group">
      <summary>
        <span>{label}</span>
        <small>
          {activeCount > 0 ? `${activeCount} 선택` : `${values.length}개`}
        </small>
      </summary>
      <div className="facet-options">
        {values.map((facet) => {
          const active = activeValues.includes(facet.value);

          return (
            <a
              key={facet.value}
              href={multi || !active ? hrefFor(facet.value) : hrefFor("")}
              className={`facet-option ${active ? "is-active" : ""}`}
              aria-current={active ? "true" : undefined}
            >
              <span className="facet-marker" aria-hidden="true" />
              <span className="facet-option-label">{facet.value}</span>
              <small>{facet.count.toLocaleString("ko-KR")}</small>
            </a>
          );
        })}
      </div>
    </details>
  );
}

function RegionFacetGroup({
  regionClusters,
  regions,
  activeRegionCluster,
  activeRegion,
  hrefForRegionCluster,
  hrefForRegion,
}: {
  regionClusters: FacetValue[];
  regions: FacetValue[];
  activeRegionCluster: string;
  activeRegion: string;
  hrefForRegionCluster: (value: string) => string;
  hrefForRegion: (value: string) => string;
}) {
  const activeCount =
    Number(Boolean(activeRegionCluster)) + Number(Boolean(activeRegion));

  return (
    <details className="facet-group is-region">
      <summary>
        <span>지역</span>
        <small>
          {activeCount > 0
            ? `${activeCount} 선택`
            : `${regionClusters.length}개`}
        </small>
      </summary>
      <div className="facet-options">
        <section className="facet-option-section" aria-label="시도">
          <h3>시도</h3>
          <div className="facet-option-list">
            {regionClusters.map((facet) => {
              const active = facet.value === activeRegionCluster;

              return (
                <a
                  key={facet.value}
                  href={
                    active
                      ? hrefForRegionCluster("")
                      : hrefForRegionCluster(facet.value)
                  }
                  className={`facet-option ${active ? "is-active" : ""}`}
                  aria-current={active ? "true" : undefined}
                >
                  <span className="facet-marker" aria-hidden="true" />
                  <span className="facet-option-label">{facet.value}</span>
                  <small>{facet.count.toLocaleString("ko-KR")}</small>
                </a>
              );
            })}
          </div>
        </section>

        {activeRegionCluster || activeRegion ? (
          <section className="facet-option-section" aria-label="시군구">
            <h3>시군구</h3>
            <div className="facet-option-list">
              {regions.map((facet) => {
                const active = facet.value === activeRegion;

                return (
                  <a
                    key={facet.value}
                    href={
                      active ? hrefForRegion("") : hrefForRegion(facet.value)
                    }
                    className={`facet-option ${active ? "is-active" : ""}`}
                    aria-current={active ? "true" : undefined}
                  >
                    <span className="facet-marker" aria-hidden="true" />
                    <span className="facet-option-label">{facet.value}</span>
                    <small>{facet.count.toLocaleString("ko-KR")}</small>
                  </a>
                );
              })}
            </div>
          </section>
        ) : null}
      </div>
    </details>
  );
}

function Pagination({
  page,
  totalPages,
  searchParams,
}: {
  page: number;
  totalPages: number;
  searchParams: PageSearchParams | undefined;
}) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <nav className="pagination" aria-label="페이지">
      {page > 1 ? (
        <a href={hrefWith(searchParams, { page: String(page - 1) })}>이전</a>
      ) : (
        <span>이전</span>
      )}
      <strong>
        {page.toLocaleString("ko-KR")} /{" "}
        {totalPages.toLocaleString("ko-KR")}
      </strong>
      {page < totalPages ? (
        <a href={hrefWith(searchParams, { page: String(page + 1) })}>다음</a>
      ) : (
        <span>다음</span>
      )}
    </nav>
  );
}

function toUrlSearchParams(searchParams: PageSearchParams | undefined) {
  const urlParams = new URLSearchParams();

  for (const [key, value] of Object.entries(searchParams || {})) {
    if (Array.isArray(value)) {
      for (const item of value) {
        if (item) urlParams.append(key, item);
      }
    } else if (value) {
      urlParams.set(key, value);
    }
  }

  return urlParams;
}

function hrefWith(
  searchParams: PageSearchParams | undefined,
  updates: Record<string, string>,
) {
  const urlParams = toUrlSearchParams(searchParams);

  for (const [key, value] of Object.entries(updates)) {
    if (value) urlParams.set(key, value);
    else urlParams.delete(key);
  }

  const query = urlParams.toString();
  return query ? `/?${query}` : "/";
}

function hrefWithToggledValue(
  searchParams: PageSearchParams | undefined,
  key: string,
  value: string,
) {
  const urlParams = toUrlSearchParams(searchParams);
  const values = Array.from(
    new Set(
      urlParams
        .getAll(key)
        .flatMap((item) => item.split(","))
        .map((item) => item.trim())
        .filter(Boolean),
    ),
  );

  urlParams.delete(key);
  for (const currentValue of values) {
    if (currentValue !== value) urlParams.append(key, currentValue);
  }
  if (!values.includes(value)) urlParams.append(key, value);
  urlParams.delete("page");

  const query = urlParams.toString();
  return query ? `/?${query}` : "/";
}

function getActiveFilters(
  params: StaySearchParams,
  searchParams: PageSearchParams | undefined,
) {
  const filters: Array<{ label: string; value: string; href: string }> = [];

  if (params.q) {
    filters.push({
      label: "검색어",
      value: params.q,
      href: hrefWith(searchParams, { q: "", page: "" }),
    });
  }
  if (params.regionCluster) {
    filters.push({
      label: "시도",
      value: params.regionCluster,
      href: hrefWith(searchParams, {
        regionCluster: "",
        region: "",
        page: "",
      }),
    });
  }
  if (params.region) {
    filters.push({
      label: "시군구",
      value: params.region,
      href: hrefWith(searchParams, { region: "", page: "" }),
    });
  }
  for (const type of params.types) {
    filters.push({
      label: "유형",
      value: type,
      href: hrefWithToggledValue(searchParams, "type", type),
    });
  }
  for (const source of params.sources) {
    filters.push({
      label: "채널",
      value: source,
      href: hrefWithToggledValue(searchParams, "source", source),
    });
  }

  return filters;
}

function getResultSummary(total: number, params: StaySearchParams) {
  const activeLabels = [
    params.q ? `"${params.q}"` : "",
    ...params.types,
    params.regionCluster,
    params.region,
    ...params.sources,
  ].filter(Boolean);
  const totalLabel = `${total.toLocaleString("ko-KR")}곳`;

  return activeLabels.length > 0
    ? `${totalLabel} · ${activeLabels.join(" · ")}`
    : totalLabel;
}
