import { Link } from "react-router-dom";
import RatingStars from "./RatingStars.jsx";
import { formatDuration, getServiceDurationMinutes } from "../utils/serviceDuration.js";

export default function ServiceCard({ service }) {
  const categoryName = service.category?.name || service.tag || service.category || "";
  const imageUrl = service.imageUrl || service.image;
  const reviewCount = service.reviewCount ?? service.reviews ?? 0;
  const durationMinutes = getServiceDurationMinutes(service);

  return (
    <div className="bg-white rounded-[10px] overflow-hidden border border-[#EBECED] shadow-[0px_4px_4px_rgba(217,217,217,0.25)] hover:shadow-lg transition-shadow">
      {/* Image */}
      <div className="relative">
        <img
          src={imageUrl}
          alt={service.name}
          className="h-[190px] w-full object-cover"
        />
        {/* Category badge top-left */}
        <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[var(--text)] shadow-sm">
          {categoryName}
        </span>
        {/* Favourite top-right */}
        <button className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm hover:bg-[var(--accent)] transition-colors">
          <svg
            viewBox="0 0 24 24"
            className="h-[15px] w-[15px]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
        {/* Stylist avatar bottom-right */}
        <div className="absolute bottom-3 right-3 h-8 w-8 rounded-full overflow-hidden border-2 border-white bg-gray-200">
          <img
            src={`https://i.pravatar.cc/40?img=${((service.id ?? 1) % 30) + 1}`}
            alt="stylist"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* Body */}
      <div className="p-4">
        {/* Name */}
        <h3 className="text-[15px] font-bold text-[var(--text)] leading-snug">
          {service.name}
        </h3>

        {/* Location + rating */}
        <div className="mt-2 flex items-center justify-between">
          <span className="flex items-center gap-1 text-[12px] text-[var(--muted)]">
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
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {service.location || "USA"}
          </span>
          <span className="flex items-center gap-1">
            <RatingStars rating={Math.round(service.rating)} len={1} />
            <span className="text-[12px] font-semibold text-[var(--text)]">
              {service.rating} ({reviewCount})
            </span>
          </span>
        </div>
        <div className="mt-2 text-[12px] text-[var(--muted)]">
          Duration: {formatDuration(durationMinutes)}
        </div>

        {/* Price + Book Now */}
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-baseline gap-1.5">
            <span className="text-[15px] font-bold text-[var(--text)]">
              ₹{service.price}
            </span>
            {service.originalPrice > service.price && (
              <span className="text-[12px] text-[var(--muted)] line-through">
                ₹{service.originalPrice}
              </span>
            )}
          </div>
          <span className="hover:text-white">
            <Link
              to={`/booking/${service.id}`}
              className="rounded-lg bg-[var(--border)] px-4 py-1.5 text-[12px] font-semibold text-white hover:bg-[var(--accent)]  transition-colors"
            >
              Book Now
            </Link>
          </span>
        </div>
      </div>
    </div>
  );
}
