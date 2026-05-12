import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/20 bg-white/70 backdrop-blur-xl">
      <div className="container-width flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-700 text-lg font-bold text-white">
            শি
          </div>

          <div>
            <h1 className="text-xl font-bold text-green-800">আমাদের শিবনগর</h1>

            <p className="text-sm text-slate-500">Community Organization</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/donate">Donate</Link>
          <Link href="/admin/projects">Add Project</Link>

          <button className="primary-button">Donate Now</button>
        </nav>
      </div>
    </header>
  );
}
