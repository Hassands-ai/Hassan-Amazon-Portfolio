import Container from "@/components/ui/Container";

export default function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-screen items-center bg-slate-50"
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left Side */}

          <div>
            <p className="mb-4 text-lg font-semibold text-blue-600">
              Amazon Brand Manager
            </p>

            <h1 className="text-5xl font-bold leading-tight text-slate-900 lg:text-7xl">
              Hassan
              <br />
              Iqbal
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-slate-600">
              Helping brands grow through Amazon SEO,
              PPC, Listing Optimization,
              Product Launches, Inventory Management,
              and Data-Driven E-commerce Strategies.
            </p>

            <div className="mt-10 flex gap-4">
              <button className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700">
                Hire Me
              </button>

              <button className="rounded-xl border border-slate-300 px-6 py-3 font-semibold transition hover:bg-slate-100">
                View Portfolio
              </button>
            </div>
          </div>

          {/* Right Side */}

          <div className="flex justify-center">
            <div className="flex h-96 w-80 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-500 to-slate-800 text-center text-white shadow-2xl">
              <div>
                <p className="text-xl font-semibold">
                  Profile Image
                </p>

                <p className="mt-2 text-sm opacity-80">
                  (We'll add your professional photo later)
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}