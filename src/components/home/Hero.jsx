export default function Hero() {
  return (
    <section className="min-h-[85vh] flex items-center justify-center px-6">

      <div className="max-w-6xl mx-auto text-center">

        <p className="text-cyan-400 font-semibold tracking-widest uppercase">
          AI Powered Electronics Store
        </p>

        <h1 className="text-6xl md:text-7xl font-bold mt-6">
          Experience the Future
          <br />
          of Electronics Shopping
        </h1>

        <p className="text-slate-400 text-xl max-w-3xl mx-auto mt-8">
          Discover premium electronics with AI recommendations,
          intelligent search, immersive shopping and live demos.
        </p>

        <div className="flex justify-center gap-4 mt-10">

          <button className="bg-cyan-500 text-slate-950 px-8 py-4 rounded-xl font-bold hover:scale-105 transition">
            Shop Now
          </button>

          <button className="border border-cyan-500 text-cyan-400 px-8 py-4 rounded-xl hover:bg-cyan-500 hover:text-slate-950 transition">
            Explore AI
          </button>

        </div>

      </div>

    </section>
  );
}