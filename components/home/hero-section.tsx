export default function HeroSection() {
  return (
    <section className="relative overflow-hidden section-spacing">
      <div className="container-width grid items-center gap-16 lg:grid-cols-2">
        <div>
          <div className="mb-6 inline-flex rounded-full border border-green-200 bg-green-100 px-4 py-2 text-sm font-medium text-green-800">
            🌱 Youth-Led Community Development
          </div>

          <h1 className="mb-6 text-5xl font-bold leading-tight text-slate-900 lg:text-7xl">
            যুবকদের নেতৃত্বে
            <span className="block text-green-700">আমাদের শিবনগরের উন্নয়ন</span>
          </h1>

          <p className="mb-8 max-w-2xl text-lg leading-8 text-slate-600">
            শিক্ষা, মানবতা ও সামাজিক উন্নয়নের জন্য আমরা একসাথে কাজ করছি।
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="primary-button">Donate Now</button>

            <button className="secondary-button">Join Volunteer Team</button>
          </div>
        </div>

        <div className="glass-card p-4">
          <img
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
            alt="Village"
            className="h-[500px] w-full rounded-3xl object-cover"
          />
        </div>
      </div>
    </section>
  );
}
