const stats = [
  {
    number: "1200+",
    label: "Trees Planted",
  },
  {
    number: "350+",
    label: "Families Helped",
  },
  {
    number: "85+",
    label: "Volunteers",
  },
  {
    number: "৳4.5L+",
    label: "Funds Raised",
  },
];

export default function StatsSection() {
  return (
    <section className="pb-24">
      <div className="container-width">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="glass-card p-6 text-center">
              <h3 className="text-3xl font-bold text-green-700 sm:text-4xl">
                {stat.number}
              </h3>

              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
