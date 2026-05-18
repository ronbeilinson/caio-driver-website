import Nav from "@/components/Nav";
import About from "@/components/About";

export const metadata = {
  title: "About — Caio Driver",
};

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main>
        <About />
      </main>
    </>
  );
}
