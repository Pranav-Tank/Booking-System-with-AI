export default function RatingStars({ rating = 0 ,len=5}) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: len }).map((_, index) => {
        const filled = rating >= index + 1;
        return (
          <svg
            key={`star-${index}`}
            viewBox="0 0 24 24"
            className={`h-4 w-4 ${filled ? "text-amber-400" : "text-slate-300"}`}
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
          </svg>
        );
      })}
    </div>
  );
}
