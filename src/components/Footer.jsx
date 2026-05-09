const footerColumns = [
  {
    title: "Product",
    links: ["Features", "Pricing", "Case studies", "Reviews", "Updates"],
  },
  {
    title: "Support",
    links: ["Getting started", "Help center", "Server status", "Report a bug", "Chat support"],
  },
  {
    title: "For Provider",
    links: ["About", "Contact us", "Careers", "Faq's", "Blog"],
  },
  {
    title: "Support",
    links: ["Getting started", "Help center", "Other Products", "Report a bug", "Chat support"],
  },
];

const socialIcons = [
  {
    label: "Facebook",
    image: "/Facebook.png",
  },
  {
    label: "Instagram",
    image: "/Instagram.png",
  },
  {
    label: "X",
    image: "/Twitter.png",
  },
  {
    label: "WhatsApp",
    image: "/WhatsApp.png",
  },
  {
    label: "YouTube",
    image: "/Youtube.png",
  },
  {
    label: "LinkedIn",
    image: "/Linkdin.png",
  },
];

export default function Footer() {
  return (
    <footer className="bg-[var(--surface-soft)] mt-16 border-t border-[var(--border)]">
      <div className="mx-auto w-full max-w-[1296px] px-6 pt-10 pb-5">
        {/* Main grid */}
        <div className="grid gap-6 lg:grid-cols-[repeat(4,200px)_1fr]">
          {/* Links columns */}
          {footerColumns.map((column, i) => (
            <div key={i}>
              <h4 className="text-[20px] font-semibold leading-[32px] text-[var(--text)] mb-6">
                {column.title}
              </h4>
              <ul className="space-y-4">
                {column.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[16px] leading-[24px] text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Subscription */}
          <div className="bg-[var(--surface)] rounded-[10px] p-5 border border-[var(--border)]">
            <h4 className="text-[20px] font-semibold leading-[32px] text-[var(--text)] mb-4">
              SignUp For Subscription
            </h4>
            <div className="flex flex-col gap-4">
              <input
                type="email"
                placeholder="Enter Email Address"
                className="w-full rounded-[5px] border border-[var(--border)] bg-[var(--surface)] px-[22px] py-2.5 text-[16px] text-[var(--text)] outline-none focus:border-[var(--accent)] transition-colors placeholder:text-[var(--muted)]"
              />
              <button className="w-full rounded-[5px] bg-gradient-to-r from-[#B56584] to-[#C9507F] px-4 py-2.5 text-[16px] font-medium text-white hover:opacity-90 transition-opacity">
                Subscribe
              </button>
              <div className="flex items-center gap-2">
                {/* App Store */}
                <a href="#" className="hover:opacity-80 transition-opacity">
                  <img
                    src="/App Store Link.png"
                    alt="Download on App Store"
                    className="h-10"
                  />
                </a>
                {/* Google Play */}
                <a href="#" className="hover:opacity-80 transition-opacity">
                  <img
                    src="/Google Play Link.png"
                    alt="Get it on Google Play"
                    className="h-10"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[var(--border)]">
          {/* Socials */}
          <div className="flex items-center gap-4">
            {socialIcons.map((s) => (
              <a
                key={s.label}
                href="#"
                aria-label={s.label}
                className="flex h-6 w-6 items-center justify-center hover:opacity-70 transition-opacity"
              >
                <img
                  src={s.image}
                  alt={s.label}
                  className="h-6 w-6 object-contain"
                />
              </a>
            ))}
          </div>

          {/* Language / Currency */}
          <div className="flex items-center gap-4 text-sm">
            <button className="flex items-center gap-2 rounded-[5px] border border-[var(--border)] bg-[var(--surface)] px-2 py-1 text-[14px] text-[var(--text)] hover:border-[var(--accent)] transition-colors">
              <span className="text-[8px]">
                <img src="/USD.png" alt="USD" className="h-4.5 rounded-[5px]" />
              </span>
              English
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path
                  d="M2.5 4.5l3 3 3-3"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button className="flex items-center gap-2 rounded-[5px] border border-[var(--border)] bg-[var(--surface)] px-2 py-1 text-[14px] text-[var(--text)] hover:border-[var(--accent)] transition-colors">
              USD
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path
                  d="M2.5 4.5l3 3 3-3"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-[16px] leading-[24px] text-[var(--text)] border-t border-[var(--border)] pt-5">
          <span>Copyright 2025 - All Rights Reserved HAIR RAP BY YOYO</span>
          <div className="flex items-center gap-4 text-[18px] leading-[30px] text-[var(--muted)]">
            <a href="#" className="hover:text-[var(--accent)]">
              Terms and Conditions
            </a>
            <span>|</span>
            <a href="#" className="hover:text-[var(--accent)]">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
