import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";
import { div } from "framer-motion/client";

export default function AboutPage() {
  return (
    <main>
      <Navbar />
      <section className="py-20">
        <div className="container-width">
          <h1 className="text-4xl font-bold text-green-700">
            About আমাদের শিবনগর
          </h1>

          <p className="mt-6 max-w-3xl leading-8 text-slate-600">
            আমাদের শিবনগর is a youth-led community organization working for
            education, relief, social welfare, transparency, and village
            development.
          </p>
          <p className="mt-6 max-w-3xl leading-8 text-slate-600">
            ঐক্যই যেখানে মূল লক্ষ্য, সেখানে মতানৈক্যর কারণগুলো এড়িয়ে চলাই শ্রেয়।
          </p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
