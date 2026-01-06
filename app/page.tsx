import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Projects from "../components/Projects";
import About from "../components/About";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="space-y-24">
        <Hero />
        <About />
        <Projects />
      </main>
      <footer className="mt-24 py-8 text-center text-zinc-500 text-sm">
        &copy; {new Date().getFullYear()} Leo. Built with Next.js.
      </footer>
    </>
  );
}
