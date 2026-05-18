import Nav from "@/components/Nav";
import Works from "@/components/Works";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Work — Caio Driver",
};

export default function WorkPage() {
  return (
    <>
      <Nav />
      <main>
        <Works />
      </main>
      <Footer />
    </>
  );
}
