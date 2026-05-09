export default function PageHero({ title, crumbs = [], image }) {
  return (
    <section
      className="relative mb-10 flex h-[200px] items-center justify-center overflow-hidden text-center text-white"
      style={{
        backgroundImage: image ? `linear-gradient(rgba(0,0,0,0.52),rgba(0,0,0,0.52)), url(${image})` : 'linear-gradient(rgba(0,0,0,0.52),rgba(0,0,0,0.52))',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div>
        <h1 className="text-[32px] font-bold leading-[48px]">{title}</h1>
        {crumbs.length > 0 && (
          <div className="mt-2.5 flex items-center justify-center gap-1.5 text-[14px] text-white/80">
            {crumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-1.5">
                {i === 0 ? (
                  /* home icon */
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="opacity-80 shrink-0">
                    <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
                  </svg>
                ) : (
                  /* chevron */
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                )}
                <span className={i === crumbs.length - 1 ? "text-white" : "text-white/75"}>
                  {crumb}
                </span>
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
