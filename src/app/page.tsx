import Link from "next/link";
import {
  Search,
  MapPin,
  Bed,
  Bath,
  Maximize2,
  Star,
  CheckCircle2,
  ArrowRight,
  Building2,
  Key,
  TrendingUp,
  Shield,
  Phone,
} from "lucide-react";
import { PublicNav } from "@/components/public-nav";
import {
  featuredProperties,
  testimonials,
  customerStats,
} from "@/lib/mock-data";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-zinc-950">
      <PublicNav />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-16">
        {/* Background gradient */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/4 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-3xl" />
          <div className="absolute right-0 top-1/2 h-[400px] w-[400px] rounded-full bg-violet-600/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-cyan-600/8 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-sm font-medium text-blue-400">
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              #1 Real Estate Platform in Angola
            </div>

            <h1 className="mt-4 text-5xl font-extrabold leading-tight tracking-tight text-zinc-100 sm:text-6xl lg:text-7xl">
              Find Your{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Perfect
              </span>{" "}
              Property
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-zinc-400 sm:text-xl">
              Whether you&apos;re buying, renting or selling — RealState connects you
              with premium properties and trusted experts across Angola&apos;s most
              sought-after locations.
            </p>

            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/properties"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-500 hover:shadow-blue-500/30"
              >
                Browse Properties
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 px-6 py-3.5 text-base font-semibold text-zinc-300 transition-colors hover:border-zinc-500 hover:text-zinc-100"
              >
                Talk to an Expert
              </Link>
            </div>
          </div>

          {/* ── Property Search Bar ── */}
          <div className="mx-auto mt-14 max-w-3xl">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-2 shadow-2xl backdrop-blur-sm">
              <div className="flex flex-col gap-2 sm:flex-row">
                {/* Type tabs */}
                <div className="flex shrink-0 gap-1 rounded-xl bg-zinc-800/60 p-1">
                  <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors">
                    Buy
                  </button>
                  <button className="rounded-lg px-4 py-2 text-sm font-semibold text-zinc-400 transition-colors hover:text-zinc-100">
                    Rent
                  </button>
                </div>

                {/* Search input */}
                <div className="relative flex-1">
                  <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                  <input
                    type="text"
                    placeholder="City, neighbourhood or address…"
                    className="h-11 w-full rounded-xl bg-zinc-800/60 pl-10 pr-4 text-sm text-zinc-200 placeholder-zinc-500 outline-none focus:ring-2 focus:ring-blue-500/50"
                  />
                </div>

                <button className="flex h-11 items-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-blue-500 shrink-0">
                  <Search className="h-4 w-4" />
                  Search
                </button>
              </div>
            </div>

            {/* Quick filters */}
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {["Apartment", "House", "Villa", "Commercial", "Land"].map(
                (label) => (
                  <button
                    key={label}
                    className="rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-xs font-medium text-zinc-400 transition-colors hover:border-zinc-500 hover:text-zinc-200"
                  >
                    {label}
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ────────────────────────────────────────────────────── */}
      <section className="border-y border-zinc-800 bg-zinc-900/40">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
            <div>
              <p className="text-4xl font-extrabold text-zinc-100">
                {customerStats.propertiesListed}+
              </p>
              <p className="mt-1 text-sm text-zinc-500">Properties Listed</p>
            </div>
            <div>
              <p className="text-4xl font-extrabold text-zinc-100">
                {customerStats.happyClients.toLocaleString()}+
              </p>
              <p className="mt-1 text-sm text-zinc-500">Happy Clients</p>
            </div>
            <div>
              <p className="text-4xl font-extrabold text-zinc-100">
                {customerStats.citiesCovered}
              </p>
              <p className="mt-1 text-sm text-zinc-500">Cities Covered</p>
            </div>
            <div>
              <p className="text-4xl font-extrabold text-zinc-100">
                {customerStats.averageDaysToSell}
              </p>
              <p className="mt-1 text-sm text-zinc-500">Avg. Days to Sell</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured Properties ───────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-500">
              Handpicked for you
            </p>
            <h2 className="mt-1 text-3xl font-bold text-zinc-100 sm:text-4xl">
              Featured Properties
            </h2>
          </div>
          <Link
            href="/properties"
            className="hidden items-center gap-1 text-sm font-medium text-blue-400 hover:text-blue-300 sm:flex"
          >
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProperties.map((property) => (
            <div
              key={property.id}
              className="group overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 transition-all hover:border-zinc-600 hover:shadow-xl hover:shadow-zinc-900/40"
            >
              {/* Image placeholder */}
              <div
                className={`relative h-52 bg-gradient-to-br ${property.imageColor}`}
              >
                {property.badge && (
                  <span className="absolute left-3 top-3 rounded-full bg-blue-600 px-2.5 py-0.5 text-xs font-semibold text-white shadow">
                    {property.badge}
                  </span>
                )}
                <span className="absolute right-3 top-3 rounded-full border border-zinc-700 bg-zinc-900/70 px-2.5 py-0.5 text-xs font-semibold capitalize text-zinc-300 backdrop-blur-sm">
                  For {property.type === "sale" ? "Sale" : "Rent"}
                </span>
                <div className="absolute inset-0 flex items-center justify-center opacity-20">
                  <Building2 className="h-24 w-24 text-white" />
                </div>
              </div>

              <div className="p-5">
                <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
                  <MapPin className="mb-0.5 mr-1 inline h-3 w-3" />
                  {property.location}
                </p>
                <h3 className="mt-1.5 text-base font-semibold text-zinc-100 group-hover:text-blue-400 transition-colors">
                  {property.title}
                </h3>

                <div className="mt-3 flex items-center gap-4 text-xs text-zinc-500">
                  <span className="flex items-center gap-1">
                    <Bed className="h-3.5 w-3.5" />
                    {property.bedrooms} Beds
                  </span>
                  <span className="flex items-center gap-1">
                    <Bath className="h-3.5 w-3.5" />
                    {property.bathrooms} Baths
                  </span>
                  <span className="flex items-center gap-1">
                    <Maximize2 className="h-3.5 w-3.5" />
                    {property.area} m²
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <p className="text-xl font-bold text-zinc-100">
                    {property.priceLabel}
                  </p>
                  <Link
                    href={`/properties/${property.id}`}
                    className="rounded-lg bg-zinc-800 px-3 py-1.5 text-xs font-semibold text-zinc-300 transition-colors hover:bg-zinc-700 hover:text-zinc-100"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center sm:hidden">
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 px-5 py-2.5 text-sm font-medium text-zinc-300 hover:border-zinc-500 hover:text-zinc-100"
          >
            View all properties <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ── Value Proposition ────────────────────────────────────────── */}
      <section className="border-y border-zinc-800 bg-zinc-900/30">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-500">
              Why RealState
            </p>
            <h2 className="mt-1 text-3xl font-bold text-zinc-100 sm:text-4xl">
              The Smarter Way to Deal in Real Estate
            </h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Building2,
                color: "text-blue-400",
                bg: "bg-blue-500/10",
                title: "Premium Listings",
                desc: "Every property is verified and professionally photographed before it goes live.",
              },
              {
                icon: Shield,
                color: "text-emerald-400",
                bg: "bg-emerald-500/10",
                title: "Secure Transactions",
                desc: "End-to-end transaction support with full legal and financial guidance.",
              },
              {
                icon: TrendingUp,
                color: "text-violet-400",
                bg: "bg-violet-500/10",
                title: "Market Insights",
                desc: "Real-time market data so you always buy, sell or rent at the right price.",
              },
              {
                icon: Phone,
                color: "text-amber-400",
                bg: "bg-amber-500/10",
                title: "Expert Support",
                desc: "Dedicated agents available 7 days a week to guide you at every step.",
              },
            ].map(({ icon: Icon, color, bg, title, desc }) => (
              <div key={title} className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
                <div className={`inline-flex rounded-xl p-3 ${bg}`}>
                  <Icon className={`h-6 w-6 ${color}`} />
                </div>
                <h3 className="mt-4 text-base font-semibold text-zinc-100">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ─────────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-500">
            Simple process
          </p>
          <h2 className="mt-1 text-3xl font-bold text-zinc-100 sm:text-4xl">
            How It Works
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {[
            {
              step: "01",
              icon: Search,
              title: "Search & Discover",
              desc: "Browse our curated listings by location, type, budget and lifestyle preferences. Save your favourites.",
            },
            {
              step: "02",
              icon: Key,
              title: "Book a Viewing",
              desc: "Schedule an in-person or virtual tour with one of our local experts at a time that suits you.",
            },
            {
              step: "03",
              icon: CheckCircle2,
              title: "Close the Deal",
              desc: "We handle the paperwork, negotiations and legal formalities so you can move in stress-free.",
            },
          ].map(({ step, icon: Icon, title, desc }) => (
            <div key={step} className="relative flex flex-col items-center text-center">
              <div className="relative mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-zinc-700 bg-zinc-900">
                <Icon className="h-7 w-7 text-blue-400" />
                <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                  {step}
                </span>
              </div>
              <h3 className="text-base font-semibold text-zinc-100">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────────────── */}
      <section className="border-y border-zinc-800 bg-zinc-900/30">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-500">
              Client stories
            </p>
            <h2 className="mt-1 text-3xl font-bold text-zinc-100 sm:text-4xl">
              Trusted by Thousands
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="flex flex-col rounded-2xl border border-zinc-800 bg-zinc-900 p-6"
              >
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <p className="flex-1 text-sm leading-relaxed text-zinc-400">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-zinc-200">
                      {t.name}
                    </p>
                    <p className="text-xs text-zinc-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-gradient-to-br from-blue-950 via-zinc-900 to-zinc-950 px-8 py-16 text-center shadow-2xl">
          <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-600/20 blur-3xl" />
          <div className="relative">
            <h2 className="text-3xl font-extrabold text-zinc-100 sm:text-4xl lg:text-5xl">
              Ready to Find Your{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Dream Property?
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              Join over 1,800 satisfied clients who found their perfect property
              through RealState. Start your search today — it&apos;s free.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/properties"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:bg-blue-500"
              >
                Browse Properties
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-600 px-7 py-3.5 text-base font-semibold text-zinc-300 transition-colors hover:border-zinc-400 hover:text-zinc-100"
              >
                Contact an Agent
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────────── */}
      <footer className="border-t border-zinc-800 bg-zinc-950">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-blue-500" />
              <span className="font-bold text-zinc-100">RealState</span>
            </div>
            <p className="text-xs text-zinc-600">
              © {new Date().getFullYear()} RealState. All rights reserved.
            </p>
            <div className="flex gap-4 text-xs text-zinc-500">
              <Link href="/properties" className="hover:text-zinc-300">Properties</Link>
              <Link href="/buy" className="hover:text-zinc-300">Buy</Link>
              <Link href="/rent" className="hover:text-zinc-300">Rent</Link>
              <Link href="/contact" className="hover:text-zinc-300">Contact</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

