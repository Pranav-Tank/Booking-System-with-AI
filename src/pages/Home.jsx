import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import RatingStars from "../components/RatingStars.jsx";
import { getBlogs, getTopServices } from "../services/api.js";

export default function Home() {
  const [topSalons, setTopSalons] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [loadingTop, setLoadingTop] = useState(true);
  const [loadingBlogs, setLoadingBlogs] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const loadTop = async () => {
      try {
        setLoadingTop(true);
        const data = await getTopServices();
        if (active) setTopSalons(data);
      } catch {
        if (active) setError("Failed to load top salons.");
      } finally {
        if (active) setLoadingTop(false);
      }
    };
    const loadBlogs = async () => {
      try {
        setLoadingBlogs(true);
        const data = await getBlogs({ limit: 3 });
        const items = Array.isArray(data) ? data : data.items || [];
        if (active) setBlogs(items.slice(0, 3));
      } catch {
        if (active) setError("Failed to load blog posts.");
      } finally {
        if (active) setLoadingBlogs(false);
      }
    };
    loadTop();
    loadBlogs();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="pb-20">
      {/* ── Hero ── */}
      <section className="relative bg-[var(--surface-soft)]">
        <div className="mx-auto flex w-full max-w-[1296px] flex-col gap-10 px-6 pt-[80px] pb-[80px] lg:flex-row lg:items-center fade-up">
          <div className="flex-1 max-w-[636px]">
            <h1 className="text-[48px] font-bold leading-[58px] text-[var(--text)]">
              Discover & Book the Best{" "}
              <span className="text-[var(--accent)]">Salons</span> Near You
            </h1>

            {/* Search bar */}
            <div className="mt-8 flex items-center gap-3 rounded-[90px] border border-[var(--border)] bg-[var(--surface)] px-5 py-3 shadow-[0px_4px_24px_rgba(205,205,205,0.25)]">
              <button className="flex items-center gap-2 text-[16px] font-normal text-[var(--text)]">
                <svg
                  width="20"
                  height="20"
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
                Service
              </button>
              <div className="h-6 w-px bg-[var(--border)]"></div>
              <button className="flex items-center gap-2 text-[16px] font-normal text-[var(--text)]">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                Location
              </button>
              <div className="h-6 w-px bg-[var(--border)]"></div>
              <button className="flex items-center gap-2 text-[16px] font-normal text-[var(--text)]">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                Date and Time
              </button>
              <Link
                to="/services"
                className="ml-auto rounded-full bg-[var(--accent)] p-3 flex items-center justify-center hover:bg-[var(--accent-dark)] transition-colors"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" />
                </svg>
              </Link>
            </div>
          </div>

          <div className="flex-1 lg:flex lg:justify-end">
            <div className="overflow-hidden rounded-[10px]">
              <img
                src="/HomePageSideImage.jpg"
                alt="Salon"
                className="h-[500px] w-full object-cover lg:w-[600px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Top Rated Salons ── */}
      <section className="mx-auto mt-16 w-full max-w-[1296px] px-6 fade-up">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-[32px] font-bold leading-[48px] text-[var(--text)]">
              Top Rated Salons Near You
            </h2>
            <p className="mt-1 text-[16px] font-medium text-[var(--muted)]">
              Discover popular salons around you, trusted by thousands.
            </p>
          </div>
          <Link
            to="/services"
            className="flex items-center gap-2 rounded-[10px] bg-[var(--accent)] px-5 py-3 text-[14px] font-semibold text-white hover:bg-[var(--accent-dark)] transition-colors"
          >
            <span className="text-white">View All</span>

            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M9.62 3.95L13.67 8L9.62 12.05"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M2.33 8H13.56"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {loadingTop && (
            <div className="text-sm text-[var(--muted)]">Loading salons…</div>
          )}
          {!loadingTop && topSalons.length === 0 && (
            <div className="text-sm text-[var(--muted)]">No salons found.</div>
          )}
          {topSalons.map((salon, index) => (
            <div
              key={salon.id}
              className="bg-white border border-[#EBECED] rounded-[10px] overflow-hidden shadow-[0px_4px_4px_rgba(217,217,217,0.25)] fade-up"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className="p-5 flex flex-col gap-5">
                <div className="flex flex-col gap-2.5">
                  <img
                    src={salon.imageUrl}
                    alt={salon.name}
                    className="h-[137px] w-full object-cover rounded-[10px]"
                  />
                  <span className="inline-block rounded-[50px] bg-[#EFFEFA] px-2 py-1 text-[10px] font-bold text-[#40C4AA] w-fit">
                    Open
                  </span>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-1 text-[14px] text-[var(--muted)]">
                    <RatingStars rating={Math.round(salon.rating)} />
                    <span>
                      {salon.rating} ({salon.reviewCount} Reviews)
                    </span>
                  </div>
                  <h3 className="mt-2 text-[20px] font-semibold leading-[32px] text-[var(--text)]">
                    {salon.name}
                  </h3>
                </div>
                <div className="border-t border-[#EBECED]"></div>
                <div className="flex items-center gap-2">
                  <div className="h-12 w-12 rounded-[10px] bg-gray-200 overflow-hidden">
                    <img
                      src={`https://i.pravatar.cc/48?img=${((salon.id ?? 1) % 30) + 1}`}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex-1 text-[14px] leading-[24px] text-[var(--muted)]">
                    {salon.location}
                  </div>
                </div>
                <div className="flex items-center justify-between text-[14px]">
                  <span className="text-[var(--muted)]">
                    by {salon.category?.name || "Stylist"}
                  </span>
                  <span className="text-[var(--accent)] font-normal">
                    {salon.distanceKm ? `${salon.distanceKm} KM` : "2.5 KM"}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Blog ── */}
      <section className="mx-auto mt-16 w-full max-w-[1296px] px-6 fade-up">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-[32px] font-bold leading-[48px] text-[var(--text)]">
              Interesting & Useful Blogs
            </h2>
            <p className="mt-1 text-[16px] font-medium text-[var(--muted)]">
              Expert tips and industry insights to help you grow.
            </p>
          </div>
          <button className="flex items-center gap-2 rounded-[10px] bg-[var(--accent)] px-5 py-3 text-[14px] font-semibold text-white hover:bg-[var(--accent-dark)] transition-colors">
            View all Blogs
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M9.62 3.95L13.67 8L9.62 12.05"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M2.33 8H13.56"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {loadingBlogs && (
            <div className="text-sm text-[var(--muted)]">Loading blogs…</div>
          )}
          {!loadingBlogs && blogs.length === 0 && (
            <div className="text-sm text-[var(--muted)]">
              No blog posts yet.
            </div>
          )}
          {blogs.map((post, index) => (
            <div
              key={post.id}
              className="bg-white border border-[#EBECED] rounded-[10px] overflow-hidden shadow-[0px_4px_4px_rgba(217,217,217,0.25)] fade-up"
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <img
                src={post.imageUrl}
                alt={post.title}
                className="h-[259px] w-full object-cover"
              />
              <div className="p-5 flex flex-col gap-5">
                <div className="flex flex-col gap-1">
                  <h3 className="text-[20px] font-semibold leading-[32px] text-[var(--text)]">
                    {post.title}
                  </h3>
                  <p className="text-[16px] leading-[24px] text-[var(--muted)]">
                    {post.excerpt}
                  </p>
                </div>
                <div className="border-t border-[#EBECED]"></div>
                <div className="flex items-center justify-between text-[14px] text-[var(--muted)]">
                  <div className="flex items-center gap-2">
                    <div className="h-9 w-9 rounded-full bg-gray-200 overflow-hidden">
                      <img
                        src={`https://i.pravatar.cc/36?img=${index + 1}`}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <span>by {post.author}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect x="3" y="4" width="18" height="18" rx="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    <span>
                      {new Date(post.publishedAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="mx-auto mt-16 mb-16 flex w-full max-w-[1200px] items-center justify-center px-6">
        <Link
          to="/services"
          className="rounded-[10px] bg-[var(--accent)] px-10 py-4 text-base font-semibold text-white hover:bg-[var(--accent-dark)] transition-colors shadow-md"
        >
          <span className="text-white">Explore Services</span>
        </Link>
      </section>

      {error && (
        <div className="mx-auto mt-6 w-full max-w-[1200px] px-6 text-sm text-red-500">
          {error}
        </div>
      )}
    </div>
  );
}
