const data = {
  raised: 450000,
  spent: 320000,
};

export default function TransparencySection() {
  const remaining = data.raised - data.spent;

  return (
    <section className="pb-24">
      <div className="container-width">
        <h2 className="mb-10 text-3xl font-bold text-slate-900 sm:text-4xl">
          Donation Transparency
        </h2>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Raised */}
          <div className="glass-card p-6 text-center">
            <p className="text-sm text-slate-500">Total Raised</p>
            <h3 className="mt-2 text-3xl font-bold text-green-700">
              ৳{data.raised.toLocaleString()}
            </h3>
          </div>

          {/* Spent */}
          <div className="glass-card p-6 text-center">
            <p className="text-sm text-slate-500">Total Spent</p>
            <h3 className="mt-2 text-3xl font-bold text-red-600">
              ৳{data.spent.toLocaleString()}
            </h3>
          </div>

          {/* Remaining */}
          <div className="glass-card p-6 text-center">
            <p className="text-sm text-slate-500">Remaining</p>
            <h3 className="mt-2 text-3xl font-bold text-blue-600">
              ৳{remaining.toLocaleString()}
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}
