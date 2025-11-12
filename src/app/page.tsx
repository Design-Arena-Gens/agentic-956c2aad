import Image from "next/image";

const collections = [
  {
    name: "Patek Philippe Grand Complications 5270P",
    price: "$219,000",
    description:
      "Hand-finished perpetual calendar chronograph in platinum with a salmon dial and applied baguette indices.",
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Audemars Piguet Royal Oak Openworked",
    price: "$139,900",
    description:
      "Iconic Gerald Genta silhouette reimagined with a skeletonized double balance wheel calibre.",
    image:
      "https://images.unsplash.com/photo-1515722467270-0f61b7fa2c8f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Rolex Cosmograph Daytona Le Mans",
    price: "$75,000",
    description:
      "Black ceramic tachymeter bezel paired with a Panda dial that celebrates half a century of motorsport legends.",
    image:
      "https://images.unsplash.com/photo-1547996887-2093963d028a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Vacheron Constantin Overseas Tourbillon",
    price: "$169,000",
    description:
      "Ultra-thin tourbillon with a sunburst blue lacquer dial and interchangeable bracelet system.",
    image:
      "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1200&q=80",
  },
];

const editorialHighlights = [
  {
    title: "Concierge Sourcing",
    copy: "Our specialists secure allocations others cannot, from boutique exclusives to limited boutique editions.",
  },
  {
    title: "Investment Advisory",
    copy: "Market intelligence and provenance verification to help you acquire pieces with enduring value.",
  },
  {
    title: "White-Glove Delivery",
    copy: "Secure, insured transit with in-person presentation available in 40+ cities worldwide.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0c0c0f] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_60%)] text-zinc-50">
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(229,201,146,0.3),transparent_45%)]" />
        <div className="relative mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-center px-6 py-24 sm:px-10 lg:px-16">
          <div className="mb-10 flex items-center gap-4 text-sm uppercase tracking-[0.35em] text-zinc-400">
            <span className="h-[1px] w-10 bg-zinc-600" />
            <span>Curated Horology</span>
          </div>
          <h1 className="max-w-3xl text-4xl font-light leading-tight text-white sm:text-5xl lg:text-6xl">
            Timepieces crafted for patrons who demand{" "}
            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 bg-clip-text font-semibold text-transparent">
              rarity, heritage, and presence.
            </span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-zinc-300 md:text-xl">
            Explore a private vault of complicated, boutique, and investment-grade watches vetted by our horological
            council. Each reference is authenticated, serviced, and backed by lifetime provenance management.
          </p>
          <div className="mt-12 flex flex-wrap items-center gap-4 text-sm font-medium">
            <a
              href="#collection"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold uppercase tracking-widest text-black transition hover:brightness-110"
            >
              View the collection
            </a>
            <a
              href="#services"
              className="rounded-full border border-zinc-600 px-6 py-3 text-sm uppercase tracking-widest text-zinc-200 hover:border-amber-300 hover:text-amber-200"
            >
              Private services
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-20 sm:px-10 lg:px-16">
        <section id="collection" className="space-y-16">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-amber-200">Collector&apos;s Vault</p>
              <h2 className="mt-2 text-3xl font-light text-white md:text-4xl">
                Four statement pieces anchored in horological significance
              </h2>
            </div>
            <p className="max-w-xl text-base text-zinc-400 md:text-lg">
              Each watch is limited to a single allocation. Reserve instantly with a fully refundable retainer. Request
              private inspections in Geneva, Dubai, Hong Kong, or New York.
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-2">
            {collections.map((watch) => (
              <article
                key={watch.name}
                className="group overflow-hidden rounded-3xl border border-white/5 bg-white/5 shadow-[0_0_80px_-40px_rgba(255,255,255,0.5)] backdrop-blur"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/70 via-transparent to-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <Image
                    src={watch.image}
                    alt={watch.name}
                    width={900}
                    height={600}
                    className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
                    priority
                  />
                  <div className="absolute left-6 top-6 rounded-full border border-white/40 bg-black/40 px-4 py-1 text-xs uppercase tracking-[0.25em]">
                    Limited
                  </div>
                </div>
                <div className="flex flex-col gap-4 px-8 py-10">
                  <div>
                    <h3 className="text-2xl font-semibold text-white">{watch.name}</h3>
                    <p className="mt-2 text-sm uppercase tracking-[0.35em] text-amber-200">{watch.price}</p>
                  </div>
                  <p className="text-base leading-relaxed text-zinc-300">{watch.description}</p>
                  <a
                    href="#inquire"
                    className="mt-4 inline-flex items-center self-start text-sm font-semibold uppercase tracking-[0.35em] text-amber-200 transition hover:text-amber-100"
                  >
                    Reserve viewing
                    <span className="ml-3 h-px w-16 bg-amber-200 transition group-hover:w-24" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="services"
          className="mt-24 grid gap-10 rounded-3xl border border-white/5 bg-gradient-to-br from-white/10 via-white/5 to-white/0 px-8 py-12 md:grid-cols-[1.1fr_0.9fr] md:items-center md:px-12"
        >
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-amber-200">Private Client Services</p>
            <h2 className="mt-4 text-3xl font-light text-white md:text-4xl">
              Beyond retail: stewarding every moment of ownership
            </h2>
            <p className="mt-6 text-lg text-zinc-200">
              From discreet acquisition to bespoke maintenance, LuxeTime ensures your collection remains immaculate and
              investment-ready. Our global ateliers and concierge partners coordinate every detail around your schedule.
            </p>
          </div>
          <ul className="grid gap-6">
            {editorialHighlights.map((item) => (
              <li key={item.title} className="rounded-2xl border border-white/10 bg-black/20 p-6">
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">{item.copy}</p>
              </li>
            ))}
          </ul>
        </section>

        <section
          id="inquire"
          className="mt-24 overflow-hidden rounded-3xl border border-white/5 bg-[linear-gradient(135deg,rgba(255,255,255,0.12),rgba(15,15,17,0.6))] p-10 md:p-16"
        >
          <div className="grid gap-12 md:grid-cols-[1.2fr_0.8fr] md:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-amber-200">Schedule A Viewing</p>
              <h2 className="mt-4 text-3xl font-light text-white md:text-4xl">
                Work with our horological council to curate your collection
              </h2>
              <p className="mt-6 text-base text-zinc-200 md:text-lg">
                Submit an inquiry and we will coordinate a private appointment tailored to your travel calendar. Expect a
                response within the hour from your assigned concierge.
              </p>
            </div>
            <form className="grid gap-5">
              <div className="grid gap-2">
                <label htmlFor="name" className="text-sm uppercase tracking-[0.3em] text-zinc-400">
                  Full name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Elena Laurent"
                  className="rounded-full border border-white/20 bg-black/30 px-6 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-amber-200 focus:outline-none focus:ring-2 focus:ring-amber-300/40"
                />
              </div>
              <div className="grid gap-2">
                <label htmlFor="email" className="text-sm uppercase tracking-[0.3em] text-zinc-400">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="concierge@luxury.io"
                  className="rounded-full border border-white/20 bg-black/30 px-6 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-amber-200 focus:outline-none focus:ring-2 focus:ring-amber-300/40"
                />
              </div>
              <div className="grid gap-2">
                <label htmlFor="interest" className="text-sm uppercase tracking-[0.3em] text-zinc-400">
                  Primary interest
                </label>
                <select
                  id="interest"
                  name="interest"
                  className="appearance-none rounded-full border border-white/20 bg-black/30 px-6 py-3 text-sm text-white focus:border-amber-200 focus:outline-none focus:ring-2 focus:ring-amber-300/40"
                  defaultValue="appointment"
                >
                  <option value="appointment">Private appointment</option>
                  <option value="valuation">Collection valuation</option>
                  <option value="consignment">Consignment services</option>
                  <option value="acquisition">Rare acquisition request</option>
                </select>
              </div>
              <button
                type="submit"
                className="mt-4 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-amber-200 via-amber-300 to-amber-200 px-6 py-3 text-sm font-semibold uppercase tracking-[0.35em] text-black transition hover:shadow-[0_12px_40px_rgba(255,204,128,0.35)]"
              >
                Request concierge
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 bg-black/40">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-xs uppercase tracking-[0.35em] text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-16">
          <span>LuxeTime Holdings © {new Date().getFullYear()}</span>
          <div className="flex gap-8">
            <a href="#collection" className="hover:text-amber-200">
              Collection
            </a>
            <a href="#services" className="hover:text-amber-200">
              Services
            </a>
            <a href="#inquire" className="hover:text-amber-200">
              Concierge
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
