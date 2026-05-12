const images = [
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
  "https://images.unsplash.com/photo-1509099836639-18ba1795216d",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846",
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
];

export default function GallerySection() {
  return (
    <section className="pb-24">
      <div className="container-width">
        <h2 className="mb-10 text-3xl font-bold text-slate-900 sm:text-4xl">
          Our Work Gallery
        </h2>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
          {images.map((img, index) => (
            <div key={index} className="overflow-hidden rounded-2xl shadow-sm">
              <img
                src={img}
                alt="Gallery"
                className="h-40 w-full object-cover transition-transform duration-300 hover:scale-110 sm:h-56"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
