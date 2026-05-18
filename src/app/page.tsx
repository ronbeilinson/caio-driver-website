import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main className="h-dvh p-4 md:p-8 flex flex-col md:flex-row gap-3 md:gap-6">
      <Link href="/about" className="relative flex-1 overflow-hidden block group min-h-0">
        <Image
          src="/images/sf.png"
          alt="San Francisco"
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          priority
        />
      </Link>

      <Link href="/work" className="relative flex-1 overflow-hidden block group min-h-0">
        <Image
          src="/images/firemen.png"
          alt="Wildland firefighters"
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          priority
        />
      </Link>
    </main>
  );
}
