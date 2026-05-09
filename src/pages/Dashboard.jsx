import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import { bookingFilters } from "../data/mockData.js";
import { getBookings, updateBookingStatus } from "../services/api.js";

const sidebarItems = [
  {
    label: "Dashboard",
    icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
    view: "dashboard",
  },
  {
    label: "Bookings",
    icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
    view: "bookings",
  },
  {
    label: "Favorites",
    icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
    view: "favorites",
  },
  {
    label: "Wallet",
    icon: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z",
    view: "wallet",
  },
  {
    label: "Reviews",
    icon: "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z",
    view: "reviews",
  },
  {
    label: "Help - AI Assistant",
    icon: "M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z",
    to: "/chat",
  },
  {
    label: "Settings",
    icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z",
    view: "settings",
  },
  {
    label: "Logout",
    icon: "M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1",
    view: "logout",
  },
];

const statusStyle = {
  Completed: "bg-green-100 text-green-600",
  Pending: "bg-amber-100 text-amber-600",
  Canceled: "bg-rose-100 text-rose-500",
};

export default function Dashboard() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeView, setActiveView] = useState("dashboard");
  const [statusCounts, setStatusCounts] = useState({
    All: 0,
    Pending: 0,
    Canceled: 0,
    Completed: 0,
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    let active = true;

    const loadStatusCounts = async () => {
      try {
        const [all, pending, canceled, completed] = await Promise.all([
          getBookings({ page: 1, limit: 1 }),
          getBookings({ status: "Pending", page: 1, limit: 1 }),
          getBookings({ status: "Canceled", page: 1, limit: 1 }),
          getBookings({ status: "Completed", page: 1, limit: 1 }),
        ]);

        if (active) {
          setStatusCounts({
            All: all.total ?? 0,
            Pending: pending.total ?? 0,
            Canceled: canceled.total ?? 0,
            Completed: completed.total ?? 0,
          });
        }
      } catch {
        if (active) setError("Failed to load booking counts.");
      }
    };

    loadStatusCounts();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    const loadBookings = async () => {
      try {
        setLoading(true);
        const params = activeFilter !== "All" ? { status: activeFilter } : {};
        const data = await getBookings(params);
        if (active) {
          setBookings(data.items || []);
          const countValue = data.total ?? (data.items || []).length;
          setStatusCounts((prev) => ({ ...prev, [activeFilter]: countValue }));
        }
      } catch {
        if (active) setError("Failed to load bookings.");
      } finally {
        if (active) setLoading(false);
      }
    };
    loadBookings();
    return () => {
      active = false;
    };
  }, [activeFilter]);

  const handleCancelBooking = async (bookingId) => {
    try {
      await updateBookingStatus(bookingId, "Canceled");
      setBookings((prev) =>
        prev.map((booking) =>
          booking.id === bookingId
            ? { ...booking, status: "Canceled" }
            : booking,
        ),
      );
      setStatusCounts((prev) => ({
        ...prev,
        Pending: Math.max(0, (prev.Pending ?? 0) - 1),
        Canceled: (prev.Canceled ?? 0) + 1,
      }));
    } catch {
      setError("Failed to cancel booking.");
    }
  };

  return (
    <div className="pb-16">
      <PageHero
        title="Dashboard"
        crumbs={["Home", "Customer", "Dashboard"]}
        image="/DashboardBackground.jpg"
      />

      <div className="mx-auto grid w-full max-w-[1296px] gap-6 px-6 lg:grid-cols-[260px_1fr]">
        {/* ── Sidebar ── */}
        <aside className="bg-[var(--surface-soft)] border border-[#EBECED] rounded-[10px] shadow-[0px_4px_4px_rgba(217,217,217,0.25)] h-fit p-5">
          {/* Avatar */}
          <div className="flex flex-col pt-3 bg-white items-center gap-3 pb-5 border-b border-[var(--border)] rounded-[10px]">
            <div className="h-20 w-20  rounded-full overflow-hidden">
              <img
                src="/John Smith.png"
                alt="John Smith"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="text-center">
              <h3 className="text-sm font-semibold text-[var(--text)]">
                John Smith
              </h3>
              <p className="text-xs text-[var(--muted)]">
                Member since Sep 2021
              </p>
            </div>
          </div>

          {/* Nav items */}
          <nav className="mt-4 space-y-1">
            {sidebarItems.map((item) => {
              const isActive = activeView === item.view;
              const content = (
                <div
                  className={`flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-sm cursor-pointer transition-colors ${
                    isActive
                      ? "text-[var(--accent)]"
                      : "text-[var(--muted)] hover:bg-[var(--surface-soft)] hover:text-[var(--text)]"
                  }`}
                  onClick={() => item.view && setActiveView(item.view)}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={item.icon} />
                  </svg>
                  {item.label}
                </div>
              );
              return item.to ? (
                <Link key={item.label} to={item.to}>
                  {content}
                </Link>
              ) : (
                <div key={item.label}>{content}</div>
              );
            })}
          </nav>
        </aside>

        {/* ── Main Content ── */}
        <section className="bg-[var(--surface-soft)] border border-[#EBECED] rounded-[10px] shadow-[0px_4px_4px_rgba(217,217,217,0.25)]">
          {activeView === "dashboard" && (
            <div className="p-6">
              <h2 className="text-base font-semibold text-[var(--text)]">
                Dashboard Overview
              </h2>
              <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface-soft)] p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-6 w-6 text-blue-600"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-[var(--text)]">
                        {bookings.length}
                      </p>
                      <p className="text-xs text-[var(--muted)]">
                        Total Bookings
                      </p>
                    </div>
                  </div>
                </div>
                <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface-soft)] p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-6 w-6 text-green-600"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-[var(--text)]">
                        {
                          bookings.filter((b) => b.status === "Completed")
                            .length
                        }
                      </p>
                      <p className="text-xs text-[var(--muted)]">Completed</p>
                    </div>
                  </div>
                </div>
                <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface-soft)] p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-6 w-6 text-amber-600"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 6v6l4 2" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-[var(--text)]">
                        {bookings.filter((b) => b.status === "Pending").length}
                      </p>
                      <p className="text-xs text-[var(--muted)]">Pending</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <h3 className="text-sm font-semibold text-[var(--text)] mb-4">
                  Recent Activity
                </h3>
                <div className="space-y-3">
                  {bookings.slice(0, 3).map((booking) => (
                    <div
                      key={booking.id}
                      className="flex items-center gap-3 rounded-[10px] border border-[var(--border)] bg-white p-4"
                    >
                      <div className="h-10 w-10 rounded-full bg-[var(--accent-soft)] flex items-center justify-center text-[var(--accent)] font-semibold text-sm">
                        {booking.service?.name?.charAt(0) || "S"}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-[var(--text)] truncate">
                          {booking.service?.name}
                        </p>
                        <p className="text-xs text-[var(--muted)]">
                          {new Date(booking.date).toLocaleDateString()}
                        </p>
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyle[booking.status] || "bg-gray-100 text-gray-500"}`}
                      >
                        {booking.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          {activeView === "bookings" && (
            <div className="bg-[var(--surface-soft)] text-[var(--text)]">
              {/* Tab Navigation & Sort */}
              <div className="flex items-center justify-between px-10 pt-8 pb-2">
                <div className="flex items-center gap-10">
                  {bookingFilters.map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setActiveFilter(filter)}
                      className={`relative pb-3 text-[14px] font-medium transition-colors ${
                        filter === activeFilter
                          ? "text-[var(--accent)]"
                          : "text-[var(--text)] hover:text-[var(--accent)]"
                      }`}
                    >
                      {filter} ({statusCounts[filter] ?? 0})
                      {filter === activeFilter && (
                        <div
                          className="absolute inset-x-0 bottom-0 h-[2px]"
                          style={{
                            background:
                              "linear-gradient(to right, rgba(181, 101, 132, 0.2), rgba(181, 101, 132, 1), rgba(181, 101, 132, 0.2))",
                          }}
                        ></div>
                      )}
                    </button>
                  ))}
                </div>
                <button className="mb-3 flex items-center gap-1.5 text-sm font-medium text-[var(--muted)] hover:text-[var(--text)]">
                  <span>Sort by</span>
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
                    <path d="M7 11V3"></path>
                    <path d="M11 7L7 3 3 7"></path>
                    <path d="M17 13v8"></path>
                    <path d="M21 17l-4 4-4-4"></path>
                  </svg>
                </button>
              </div>

              {/* Bookings Content */}
              <div className="p-6">
                <div className="space-y-4">
                  {loading && (
                    <div className="text-sm text-[var(--muted)]">
                      Loading bookings…
                    </div>
                  )}
                  {!loading && bookings.length === 0 && (
                    <div className="rounded-[10px] bg-[var(--surface)] px-5 py-8 text-center text-sm text-[var(--muted)]">
                      No bookings yet.
                    </div>
                  )}
                  {bookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="rounded-[12px] border border-[var(--border)] bg-[var(--surface)] px-6 py-5 shadow-[0px_4px_4px_0px_rgba(217,217,217,0.25)]"
                    >
                      {/* Top Section */}
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4">
                          <input
                            type="checkbox"
                            className="mt-1.5 h-4 w-4 rounded-[4px] border-[var(--border)] accent-[var(--accent)]"
                          />
                          <div>
                            <p className="text-[16px] font-semibold text-[var(--text)]">
                              {booking.service?.name || "Service"}
                            </p>
                            <p className="mt-1 text-[14px] text-[var(--muted)]">
                              # {booking.id.slice(0, 4)}
                            </p>
                          </div>
                        </div>
                        <div
                          className={`rounded-full px-3 py-1 text-[12px] font-medium ${
                            booking.status === "Completed"
                              ? "bg-green-100 text-green-600"
                              : booking.status === "Canceled"
                                ? "bg-rose-100 text-rose-500"
                                : "bg-amber-100 text-amber-600"
                          }`}
                        >
                          {booking.status}
                        </div>
                      </div>

                      <div className="my-5 h-[1px] w-full bg-[var(--border)]"></div>

                      {/* Bottom Section */}
                      <div className="flex items-center justify-between text-[14px] text-[var(--text)]">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-[var(--accent)]">
                            Booking Date
                          </span>
                          <span className="text-[var(--text)]">
                            {new Date(booking.date).toLocaleDateString(
                              "en-GB",
                              {
                                weekday: "short",
                                day: "numeric",
                                month: "short",
                              },
                            )}{" "}
                            • {booking.timeSlot}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-[var(--text)]">
                          <span className="font-medium text-[var(--text)]">
                            Total paid
                          </span>
                          <span className="font-semibold">
                            ₹{booking.totalPrice}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          {booking.status === "Pending" && (
                            <button
                              type="button"
                              onClick={() => handleCancelBooking(booking.id)}
                              className="rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-600 hover:bg-rose-100"
                            >
                              Cancel
                            </button>
                          )}
                          <button className="flex items-center gap-1 font-medium text-[var(--accent)] hover:opacity-80">
                            Booking Details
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
                              <path d="M9 18l6-6-6-6" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                <div className="mt-6 flex items-center gap-2 justify-start pl-2">
                  <button className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--surface)] shadow-sm border border-[var(--border)] text-[var(--muted)] hover:text-[var(--accent)] transition-colors">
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
                      <path d="M15 18l-6-6 6-6" />
                    </svg>
                  </button>
                  <button className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent)] text-white font-medium text-[13px]">
                    1
                  </button>
                  <button className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--text)] font-medium text-[13px] hover:text-[var(--accent)] transition-colors">
                    2
                  </button>
                  <button className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--text)] font-medium text-[13px] hover:text-[var(--accent)] transition-colors">
                    3
                  </button>
                  <button className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--surface)] shadow-sm border border-[var(--border)] text-[var(--muted)] hover:text-[var(--accent)] transition-colors">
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
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>

      {error && (
        <div className="mx-auto mt-6 w-full max-w-[1200px] px-6 text-sm text-red-500">
          {error}
        </div>
      )}
    </div>
  );
}
