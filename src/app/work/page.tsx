import SiteNav from "@/components/SiteNav";
import Works from "@/components/Works";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Work — Caio Driver",
};

export default function WorkPage() {
  return (
    <>
      <SiteNav />
      <main>
        <Works />
      </main>
      <Footer />
    </>
  );
}
