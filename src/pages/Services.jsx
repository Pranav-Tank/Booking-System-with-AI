import { useEffect, useState, useRef } from "react";
import PageHero from "../components/PageHero.jsx";
import RatingStars from "../components/RatingStars.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import { getCategories, getServices } from "../services/api.js";
import { getServiceDurationMinutes } from "../utils/serviceDuration.js";

export default function Services() {
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [maxPrice, setMaxPrice] = useState(999);
  const [maxDuration, setMaxDuration] = useState(120);
  const [sort, setSort] = useState("price_asc");
  const [selectedRatings, setSelectedRatings] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  const [appliedFilters, setAppliedFilters] = useState({
    search: "",
    categoryId: "",
    maxPrice: 999,
    maxDuration: 120,
    sort: "price_asc",
    ratings: [],
  });

  useEffect(() => {
    let active = true;
    const loadCategories = async () => {
      try {
        const data = await getCategories();
        if (active) setCategories(data);
      } catch {
        if (active) setError("Failed to load categories.");
      }
    };
    loadCategories();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    const loadServices = async () => {
      try {
        setLoading(true);
        const params = {
          search: appliedFilters.search || undefined,
          categoryId: appliedFilters.categoryId || undefined,
          maxPrice: appliedFilters.maxPrice,
          sort: appliedFilters.sort,
          ratings: appliedFilters.ratings?.join(",") || undefined,
          page,
          limit: 12,
        };
        const data = await getServices(params);
        if (active) {
          setServices(data.items || []);
          setTotalItems(data.total || 0);
          setTotalPages(Math.ceil((data.total || 0) / 12) || 1);
        }
      } catch {
        if (active) setError("Failed to load services.");
      } finally {
        if (active) setLoading(false);
      }
    };
    loadServices();
    return () => {
      active = false;
    };
  }, [appliedFilters, page]);

  const handleSearch = () => {
    setPage(1);
    setAppliedFilters({
      search,
      categoryId: selectedCategory,
      maxPrice,
      maxDuration,
      sort,
      ratings: selectedRatings,
    });
    // Bring page into view after applying filters
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleReset = () => {
    setSearch("");
    setSelectedCategory("");
    setMaxPrice(1000);
    setMaxDuration(120);
    setSort("price_asc");
    setSelectedRatings([]);
    setPage(1);
    setAppliedFilters({
      search: "",
      categoryId: "",
      maxPrice: 1000,
      maxDuration: 120,
      sort: "price_asc",
      ratings: [],
    });
  };

  const visibleServices = services.filter(
    (item) => getServiceDurationMinutes(item) <= appliedFilters.maxDuration,
  );

  // Scroll to top when page changes (skip initial mount)
  const pageDidMount = useRef(false);
  useEffect(() => {
    if (!pageDidMount.current) {
      pageDidMount.current = true;
      return;
    }
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [page]);

  return (
    <div className="pb-16">
      <PageHero
        title="Services"
        crumbs={["Home", "Services"]}
        image="/ServiceBackground.jpg"
      />

      <div className="mx-auto grid w-full max-w-[1296px] gap-8 px-6 lg:grid-cols-[260px_1fr]">
        {/* ── Sidebar Filters ── */}
        <aside className="bg-white border border-[#EBECED] rounded-[10px] shadow-[0px_4px_4px_rgba(217,217,217,0.25)] h-fit p-5 text-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polygon points="3 4 21 4 14 12 14 19 10 21 10 12 3 4" />
              </svg>
              <span className="lowercase">Filters</span>
            </div>
            <button
              onClick={handleReset}
              className="text-xs text-[var(--accent)] hover:underline"
            >
              Reset Filter
            </button>
          </div>

          <div className="mt-5 space-y-5">
            {/* Search */}
            <div>
              <p className="text-xs font-semibold text-[var(--muted)] uppercase tracking-wide">
                Search By Keyword
              </p>
              <input
                type="text"
                placeholder="What are you looking for?"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="mt-2 w-full rounded-[10px] border border-[var(--border)] px-3 py-2.5 text-xs outline-none focus:border-[var(--accent)] transition-colors"
              />
            </div>

            {/* Categories */}
            <div>
              <div className="flex items-center justify-between cursor-pointer">
                <p className="text-xs font-semibold text-[var(--muted)] uppercase tracking-wide">
                  Categories
                </p>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>
              <div className="mt-2 text-xs flex flex-col gap-[14px]">
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={!selectedCategory}
                    onChange={() => setSelectedCategory("")}
                    className="accent-[var(--accent)]"
                  />
                  All Categories
                </label>
                {categories.length > 0 ? (
                  categories.map((item) => (
                    <label
                      key={item.id}
                      className="flex cursor-pointer items-center gap-2"
                    >
                      <input
                        type="checkbox"
                        checked={String(selectedCategory) === String(item.id)}
                        onChange={() => setSelectedCategory(String(item.id))}
                        className="accent-[var(--accent)]"
                      />
                      {item.name}
                    </label>
                  ))
                ) : (
                  <>
                    <label className="flex cursor-pointer items-center gap-2 text-[var(--text)] text-[14px] leading-tight">
                      <input
                        type="checkbox"
                        className="accent-[var(--accent)] w-4 h-4 rounded-sm border-[var(--border)]"
                      />
                      Hair Cut and Blow Dry
                    </label>
                    <label className="flex cursor-pointer items-center gap-2 text-[var(--text)] text-[14px] leading-tight">
                      <input
                        type="checkbox"
                        className="accent-[var(--accent)] w-4 h-4 rounded-sm border-[var(--border)]"
                      />
                      Royal Hair Cut
                    </label>
                    <label className="flex cursor-pointer items-center gap-2 text-[var(--text)] text-[14px] leading-tight">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="accent-[var(--accent)] w-4 h-4 rounded-sm border-[var(--border)]"
                      />
                      Kids Cut
                    </label>
                    <label className="flex cursor-pointer items-center gap-2 text-[var(--text)] text-[14px] leading-tight">
                      <input
                        type="checkbox"
                        className="accent-[var(--accent)] w-4 h-4 rounded-sm border-[var(--border)]"
                      />
                      Elegant Hair Wash
                    </label>
                    <label className="flex cursor-pointer items-center gap-2 text-[var(--text)] text-[14px] leading-tight">
                      <input
                        type="checkbox"
                        className="accent-[var(--accent)] w-4 h-4 rounded-sm border-[var(--border)]"
                      />
                      Root Touch up
                    </label>
                    <label className="flex cursor-pointer items-center gap-2 text-[var(--text)] text-[14px] leading-tight">
                      <input
                        type="checkbox"
                        className="accent-[var(--accent)] w-4 h-4 rounded-sm border-[var(--border)]"
                      />
                      Hair Color
                    </label>
                  </>
                )}
                <button className="text-[var(--accent)] hover:underline flex items-center gap-1 font-medium mt-1">
                  View More{" "}
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Sub Category */}
            <div>
              <p className="text-xs font-semibold text-[var(--muted)] uppercase tracking-wide">
                Sub Category
              </p>
              <select className="mt-2 w-full rounded-[10px] border border-[var(--border)] px-3 py-2.5 text-xs outline-none focus:border-[var(--accent)] transition-colors">
                <option>Select Sub Category</option>
              </select>
            </div>

            {/* Location */}
            <div>
              <p className="text-xs font-semibold text-[var(--muted)] uppercase tracking-wide">
                Location
              </p>
              <div className="relative mt-2">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <input
                  type="text"
                  placeholder="Select Location"
                  className="w-full rounded-[10px] border border-[var(--border)] py-2.5 pl-9 pr-3 text-xs outline-none focus:border-[var(--accent)] transition-colors"
                />
              </div>
            </div>

            {/* Price Range */}
            <div>
              <p className="text-xs font-semibold text-[var(--muted)] uppercase tracking-wide">
                Price Range
              </p>
              <div className="flex items-center justify-between">
                <p className="mt-1 text-xs text-[var(--muted)]">
                  Price: $0 - ${maxPrice}
                </p>
              </div>
              <input
                type="range"
                min="0"
                max="1000"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="mt-2 w-full accent-[var(--accent)]"
              />
              <div className="mt-1 flex items-center justify-between text-xs text-[var(--muted)]">
                <span>Rs 0</span>
                <span>Rs {maxPrice}</span>
              </div>
            </div>

            {/* Duration */}
            <div>
              <p className="text-xs font-semibold text-[var(--muted)] uppercase tracking-wide">
                Duration
              </p>
              <div className="flex items-center justify-between">
                <p className="mt-1 text-xs text-[var(--muted)]">
                  Up to {maxDuration} mins
                </p>
              </div>
              <input
                type="range"
                min="15"
                max="120"
                step="15"
                value={maxDuration}
                onChange={(e) => setMaxDuration(Number(e.target.value))}
                className="mt-2 w-full accent-[var(--accent)]"
              />
            </div>

            {/* Ratings */}
            <div>
              <p className="text-xs font-semibold text-[var(--muted)] uppercase tracking-wide">
                Ratings
              </p>
              <div className="mt-2 space-y-2">
                {[5, 4, 3, 2, 1].map((r) => (
                  <label
                    key={r}
                    className="flex cursor-pointer items-center gap-2 text-xs w-full"
                  >
                    <input
                      type="checkbox"
                      className="accent-[var(--accent)]"
                      checked={selectedRatings.includes(r)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedRatings([...selectedRatings, r]);
                        } else {
                          setSelectedRatings(
                            selectedRatings.filter((rating) => rating !== r),
                          );
                        }
                      }}
                    />
                    <RatingStars rating={r} />
                    <span className="text-[var(--muted)] ml-auto text-[12px]">
                      (
                      {
                        // Note: actual count logic depends on backend returning aggregations or we fall back to 0.
                        // For demonstration, we keep it as filtering the current page items for now:
                        services.filter((s) => Math.round(s.rating || 5) === r)
                          .length
                      }
                      )
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <button
              onClick={handleSearch}
              className="flex w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--accent)] py-3 text-xs font-semibold text-white hover:bg-[var(--accent-dark)] transition-colors"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
              Search
            </button>
          </div>
        </aside>

        {/* ── Service Grid ── */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-[var(--text)]">
                Found{" "}
                <span className="text-[var(--accent)]">
                  {visibleServices.length}
                </span>{" "}
                Services
              </h2>
              <p className="text-xs text-[var(--muted)]">
                Showing this page from {totalItems} total matches
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <label className="text-[var(--muted)]">Sort:</label>
              <select
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value);
                  setAppliedFilters((prev) => ({
                    ...prev,
                    sort: e.target.value,
                  }));
                }}
                className="rounded-[10px] border border-[var(--border)] px-4 py-2 text-xs outline-none focus:border-[var(--accent)] transition-colors bg-white"
              >
                <option value="price_asc">Price (Low to High)</option>
                <option value="price_desc">Price (High to Low)</option>
                <option value="rating_desc">Top Rated</option>
                <option value="newest">Newest</option>
              </select>
              <button className="rounded-[10px] border border-[var(--border)] px-4 py-2 text-xs hover:border-[var(--accent)] transition-colors bg-white flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <rect
                    x="2"
                    y="2"
                    width="5"
                    height="5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="9"
                    y="2"
                    width="5"
                    height="5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="2"
                    y="9"
                    width="5"
                    height="5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="9"
                    y="9"
                    width="5"
                    height="5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
              </button>
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {loading && (
              <div className="text-sm text-[var(--muted)]">
                Loading services…
              </div>
            )}
            {!loading && visibleServices.length === 0 && (
              <div className="text-sm text-[var(--muted)]">
                No services found.
              </div>
            )}
            {visibleServices.map((service, index) => (
              <div
                key={service.id}
                className="fade-up"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <ServiceCard service={service} />
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 0 && (
            <div className="mt-8 flex items-center justify-center gap-1.5 text-xs font-semibold">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1}
                className="flex h-8 items-center gap-1.5 px-2.5 text-[var(--muted)] hover:text-[var(--accent)] transition-colors disabled:opacity-50 disabled:hover:text-[var(--muted)]"
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M15 18l-6-6 6-6" />
                </svg>
                Prev
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`h-8 w-8 rounded-full border border-[var(--border)] transition-colors ${
                    p === page
                      ? "bg-[var(--accent)] text-white border-[var(--accent)]"
                      : "bg-white text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  }`}
                >
                  {p}
                </button>
              ))}

              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page >= totalPages}
                className="flex h-8 items-center gap-1.5 px-2.5 text-[var(--muted)] hover:text-[var(--accent)] transition-colors disabled:opacity-50 disabled:hover:text-[var(--muted)]"
              >
                Next
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>

      {error && (
        <div className="mx-auto mt-6 w-full max-w-[1200px] px-6 text-sm text-red-500">
          {error}
        </div>
      )}
    </div>
  );
}
