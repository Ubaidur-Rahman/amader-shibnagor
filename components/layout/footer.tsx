export default function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="container-width py-16">
        <div className="grid gap-10 lg:grid-cols-3">
          {/* Left */}
          <div>
            <h2 className="text-xl font-bold text-green-700">আমাদের শিবনগর</h2>

            <p className="mt-4 text-sm leading-6 text-slate-600">
              Youth-led community organization working for education, relief,
              and village development.
            </p>
          </div>

          {/* Middle */}
          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              Quick Links
            </h3>

            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              <li>Home</li>
              <li>Projects</li>
              <li>Gallery</li>
              <li>Transparency</li>
              <li>Contact</li>
            </ul>
          </div>

          {/* Right */}
          <div>
            <h3 className="text-lg font-semibold text-slate-900">Contact</h3>

            <div className="mt-4 space-y-2 text-sm text-slate-600">
              <p>📞 +880 1XXXXXXXXX</p>
              <p>📧 info@shibnagar.org</p>
              <p>📍 Shibnagar, Bangladesh</p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 border-t pt-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} আমাদের শিবনগর. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
