import SiteNav from "@/components/SiteNav";
import About from "@/components/About";

export const metadata = {
  title: "About — Caio Driver",
};

export default function AboutPage() {
  return (
    <>
      <SiteNav />
      <main>
        <About />
      </main>
    </>
  );
}
