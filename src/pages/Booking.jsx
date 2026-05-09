import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import RatingStars from "../components/RatingStars.jsx";
import { bookingFormOptions } from "../data/mockData.js";
import {
  createBooking,
  getServiceById,
  getServiceSlots,
} from "../services/api.js";

export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [loadingService, setLoadingService] = useState(true);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [slots, setSlots] = useState(bookingFormOptions.timeSlots);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  useEffect(() => {
    let active = true;
    const loadService = async () => {
      try {
        setLoadingService(true);
        const data = await getServiceById(id);
        if (active) setService(data);
      } catch {
        if (active) setError("Unable to load service details.");
      } finally {
        if (active) setLoadingService(false);
      }
    };
    loadService();
    return () => {
      active = false;
    };
  }, [id]);

  const handleFetchSlots = async () => {
    setLoadingSlots(true);
    try {
      const response = await getServiceSlots(id, selectedDate || undefined);
      setSlots(response.map((slot) => slot.time));
    } catch {
      setError("Unable to load slots.");
    } finally {
      setLoadingSlots(false);
    }
  };

  const summary = useMemo(
    () => ({
      total: service?.price ?? 0,
      original: service?.originalPrice ?? 0,
    }),
    [service],
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.firstName || !form.lastName) {
      setError("Please enter your name.");
      return;
    }
    if (!selectedDate) {
      setError("Select a booking date.");
      return;
    }
    if (!selectedTime) {
      setError("Select a time slot before booking.");
      return;
    }
    setError("");
    setSuccess("");
    try {
      setSubmitting(true);
      await createBooking({
        customerName: `${form.firstName} ${form.lastName}`.trim(),
        email: form.email || undefined,
        phone: form.phone || undefined,
        date: selectedDate,
        timeSlot: selectedTime,
        totalPrice: summary.total,
        notes: form.message || undefined,
        serviceId: Number(id),
      });
      setSuccess("Booking confirmed! Check your dashboard for status.");
      navigate("/dashboard");
    } catch {
      setError("Unable to create booking.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls =
    "w-full rounded-[10px] border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-3 text-sm outline-none focus:border-[var(--accent)] transition-colors placeholder:text-[#B0B4BD]";
  const formatPrice = (value) =>
    new Intl.NumberFormat("en-IN").format(value || 0);
  const reviewCount = service?.reviewCount ?? 255;

  return (
    <div className="pb-16">
      <PageHero
        title="Booking"
        crumbs={["Home", "Services", "Booking"]}
        image="/ServiceBackground.jpg"
      />

      <div className="mx-auto w-full max-w-[1296px] px-6">
        {/* Service info card */}
        <section className="bg-white border border-[#EBECED] rounded-[5px] shadow-[2px_3px_5px_rgba(0,0,0,0.0018)] p-6">
          <div className="flex flex-col xl:flex-row justify-between items-center gap-6">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6 flex-1 w-full">
              {/* Image Group */}
              {service?.imageUrl && (
                <img
                  src={service.imageUrl}
                  alt={service.name}
                  className="h-[120px] w-[120px] rounded-[5px] border-2 border-white object-cover shrink-0"
                />
              )}

              {/* Text Group */}
              <div className="flex flex-col items-start gap-2 w-full md:w-[320px] shrink-0">
                <div className="flex items-center gap-2">
                  <RatingStars rating={Math.round(service?.rating || 5)} />
                  <span className="text-[#242B3A] text-sm font-medium">
                    {service?.rating || 4.9}
                  </span>
                  <span className="text-[#656B76] text-sm">
                    ({reviewCount} reviews)
                  </span>
                </div>

                <div className="flex flex-col">
                  <div className="flex items-center gap-2 leading-8">
                    <h2 className="text-[20px] font-semibold text-[#242B3A]">
                      {loadingService ? "Loading…" : service?.name}
                    </h2>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="#03C95A"
                    >
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="#FFC107"
                    >
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </div>
                  <p className="text-[16px] text-[#656B76] leading-6">
                    We connect top talents with top companies
                  </p>
                </div>

                <div className="flex items-center gap-3 mt-1">
                  <div className="flex items-center gap-1 text-[#656B76] text-sm">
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
                      <rect width="7" height="7" x="3" y="3" rx="1" />
                      <rect width="7" height="7" x="14" y="3" rx="1" />
                      <rect width="7" height="7" x="14" y="14" rx="1" />
                      <rect width="7" height="7" x="3" y="14" rx="1" />
                    </svg>
                    <span>Salon Industry</span>
                  </div>
                  <div className="flex items-center gap-1 text-[#656B76] text-sm">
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
                      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                      <line x1="16" x2="16" y1="2" y2="6" />
                      <line x1="8" x2="8" y1="2" y2="6" />
                      <line x1="3" x2="21" y1="10" y2="10" />
                    </svg>
                    <span>Member Since 19 Aug 2023</span>
                  </div>
                </div>
              </div>

              {/* Contact Info Grid */}
              <div className="flex flex-col sm:flex-row items-start gap-4 lg:ml-auto w-full xl:w-auto">
                {/* Column 1 */}
                <div className="flex flex-col gap-5 sm:w-[215px]">
                  <div>
                    <div className="flex items-center gap-2 text-[#242B3A] font-medium text-[16px]">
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
                        <rect width="20" height="16" x="2" y="4" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                      Email
                    </div>
                    <div className="text-[#656B76] text-[16px] pl-6 mt-1">
                      Glamxxxxxx@example.com
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-[#242B3A] font-medium text-[16px]">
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
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                      Phone Number
                    </div>
                    <div className="text-[#656B76] text-[16px] pl-6 mt-1">
                      +1 888 8XX XXXX
                    </div>
                  </div>
                </div>

                {/* Column 2 */}
                <div className="flex flex-col gap-5 sm:w-[295px]">
                  <div>
                    <div className="flex items-center gap-2 text-[#242B3A] font-medium text-[16px]">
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
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                        <path d="M2 12h20" />
                      </svg>
                      Language Known
                    </div>
                    <div className="text-[#656B76] text-[16px] pl-6 mt-1">
                      English, Arabic, French{" "}
                      <span className="text-[#B56584]">+4 More</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-[#242B3A] font-medium text-[16px]">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      Address
                    </div>
                    <div className="text-[#656B76] text-[16px] pl-6 mt-1">
                      Texas, USA
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Group */}
            <div className="flex flex-col items-start gap-2 w-full xl:w-[163px] shrink-0 border-t xl:border-t-0 border-[#EBECED] pt-1 xl:pt-0">
              <button className="flex items-center justify-center gap-2 w-full h-[36px] bg-[#B56584] text-white rounded-[5px] text-sm font-medium hover:bg-[#a05673] transition-colors">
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
                  <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                  <line x1="16" x2="16" y1="2" y2="6" />
                  <line x1="8" x2="8" y1="2" y2="6" />
                  <line x1="3" x2="21" y1="10" y2="10" />
                </svg>
                View Salon
              </button>

              <div className="flex flex-col items-start w-full gap-2 mt-1">
                <span className="text-[#242B3A] text-[16px] font-medium">
                  Social Profiles
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    "/Facebook.png",
                    "/Instagram.png",
                    "/Twitter.png",
                    "/WhatsApp.png",
                    "/Youtube.png",
                    "/Linkdin.png",
                  ].map((icon) => (
                    <img
                      key={icon}
                      src={icon}
                      alt=""
                      className="h-5 w-5 object-contain"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Form heading */}
        <section className="mt-10 p-5">
          <h2 className="text-[32px] font-bold leading-[48px] text-[var(--text)]">
            Book an Appointment
          </h2>
          <p className="mt-2 w-[850px] text-[16px] font-medium text-[var(--muted)]">
            Ready to take the first step toward your dream property? Fill out
            the form below, and our real estate wizards will work their magic to
            find your perfect match. Don't wait; let's embark on this exciting
            journey together.
          </p>
        </section>

        {/* Booking form */}
        <form
          className="bg-white border border-[#EBECED] rounded-[10px] shadow-[0px_4px_4px_rgba(217,217,217,0.25)] mt-6 grid gap-10 p-15 md:grid-cols-4"
          onSubmit={handleSubmit}
        >
          <label className="flex flex-col gap-1.5 text-xs font-semibold text-[var(--text)]">
            First Name
            <input
              type="text"
              value={form.firstName}
              onChange={(e) =>
                setForm((p) => ({ ...p, firstName: e.target.value }))
              }
              placeholder="Enter First Name"
              className={inputCls}
            />
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-semibold text-[var(--text)]">
            Last Name
            <input
              type="text"
              value={form.lastName}
              onChange={(e) =>
                setForm((p) => ({ ...p, lastName: e.target.value }))
              }
              placeholder="Enter Last Name"
              className={inputCls}
            />
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-semibold text-[var(--text)]">
            Email
            <input
              type="email"
              value={form.email}
              onChange={(e) =>
                setForm((p) => ({ ...p, email: e.target.value }))
              }
              placeholder="Enter Email"
              className={inputCls}
            />
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-semibold text-[var(--text)]">
            Phone
            <input
              type="tel"
              value={form.phone}
              onChange={(e) =>
                setForm((p) => ({ ...p, phone: e.target.value }))
              }
              placeholder="Enter Phone"
              className={inputCls}
            />
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-semibold text-[var(--text)] md:col-span-4">
            Choose Whom
            <select className={inputCls}>
              {bookingFormOptions.genders.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-semibold text-[var(--text)]">
            Choose Stylist
            <select className={inputCls}>
              {bookingFormOptions.stylists.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-semibold text-[var(--text)]">
            Gender
            <select className={inputCls}>
              {bookingFormOptions.genders.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-semibold text-[var(--text)]">
            Services Type
            <select className={inputCls}>
              {bookingFormOptions.serviceTypes.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-semibold text-[var(--text)]">
            Service Category
            <select className={inputCls}>
              {bookingFormOptions.serviceCategories.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-semibold text-[var(--text)] md:col-span-2">
            Select Date
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className={inputCls}
            />
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-semibold text-[var(--text)] md:col-span-2">
            Time
            <select
              className={inputCls}
              value={selectedTime}
              onChange={(e) => setSelectedTime(e.target.value)}
              onFocus={handleFetchSlots}
            >
              <option value="">Select Time</option>
              {slots.map((slot) => (
                <option key={slot}>{slot}</option>
              ))}
            </select>
            {loadingSlots && (
              <span className="text-xs text-[var(--muted)]">
                Loading slots…
              </span>
            )}
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-semibold text-[var(--text)] md:col-span-4">
            Message
            <textarea
              rows={4}
              placeholder="Enter your message here"
              value={form.message}
              onChange={(e) =>
                setForm((p) => ({ ...p, message: e.target.value }))
              }
              className={inputCls}
            />
          </label>

          {/* Price summary */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[10px]  py-4 md:col-span-4">
            <div>
              <p className="text-xs text-[var(--muted)]">Total</p>
              <div className="mt-0.5 flex items-baseline gap-2">
                <span className="text-xl font-semibold text-[var(--text)]">
                  ₹{formatPrice(summary.total)}
                </span>
                {summary.original > summary.total && (
                  <span className="text-sm text-[var(--muted)] line-through">
                    ₹{formatPrice(summary.original)}
                  </span>
                )}
              </div>
            </div>
            {summary.original > summary.total && (
              <span className="rounded bg-[#1CCE6B] px-3 py-1 text-xs font-semibold text-white">
                {Math.round(
                  ((summary.original - summary.total) / summary.original) * 100,
                )}
                % OFF
              </span>
            )}
          </div>

          <label className="flex items-center gap-2 text-xs text-[var(--muted)] md:col-span-2">
            <input type="checkbox" className="accent-[var(--accent)]" />I agree
            with Terms of Use and Privacy Policy
          </label>

          {error && (
            <p className="text-xs text-red-500 md:col-span-2">{error}</p>
          )}
          {success && (
            <p className="text-xs text-green-600 md:col-span-2">{success}</p>
          )}

          <div className="flex justify-end md:col-span-2">
            <button
              type="submit"
              disabled={submitting}
              className="rounded bg-[var(--accent)] px-8 py-3 text-sm font-semibold text-white hover:bg-[var(--accent-dark)] transition-colors disabled:opacity-60"
            >
              Book Now
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
