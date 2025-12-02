import Hero from "@/components/home/Hero";
import ValueProposition from "@/components/home/ValueProposition";
import SnippetShowcase from "@/components/home/SnippetShowcase";
import Services from "@/components/services/Services";
import About from "@/components/about/About";
import Contact from "@/components/contact/Contact";

export default function Home() {
  return (
    <main className="relative">
      {/* Hero Section - Layer 1 */}
      <div className="z-0">
        <Hero />
      </div>

      {/* Value Proposition - Layer 2 */}
      <div className="relative z-10 bg-black">
        <ValueProposition />
      </div>

      {/* Snippet Showcase - Layer 3 */}
      <div className="relative z-20 bg-black">
        <SnippetShowcase />
      </div>

      {/* Services - Layer 4 (Parallax) */}
      <div className="sticky top-0 z-30">
        <Services />
      </div>

      {/* About - Layer 5 (Parallax) */}
      <div className="sticky top-0 z-40">
        <About />
      </div>

      {/* Contact - Layer 6 (Parallax) */}
      <div className="sticky top-0 z-50">
        <Contact />
      </div>
    </main>
  );
}
