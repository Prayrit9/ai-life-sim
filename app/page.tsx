import Link from "next/link";

export default function Home() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(255,74,216,0.28),transparent_40%),radial-gradient(circle_at_82%_8%,rgba(27,177,255,0.25),transparent_36%),radial-gradient(circle_at_50%_100%,rgba(135,71,255,0.3),transparent_44%)]" />

      <section className="glass relative z-10 w-full max-w-4xl rounded-3xl p-8 text-center sm:p-12">
        <p className="mb-4 inline-flex rounded-full border border-white/20 bg-white/8 px-4 py-1 text-sm text-fuchsia-100">
          AI + Story + Strategy
        </p>
        <h1 className="font-[family-name:var(--font-syne)] text-4xl leading-tight sm:text-6xl">
          Simulate Your Future 🚀
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base text-white/80 sm:text-lg">
          See where your life is heading in the next 10 years. Explore alternate
          timelines, unlock hidden trade-offs, and discover the version of your
          life you actually want to live.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/simulate"
            className="group inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-fuchsia-500 via-violet-500 to-sky-500 px-7 py-3 text-lg font-semibold text-white transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
          >
            Start Simulation
            <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
          </Link>
          <p className="text-sm text-white/65">No signup required</p>
        </div>
      </section>
    </main>
  );
}
