import Link from "next/link";
import Image from "next/image";
import { getHomePage } from "@/sanity/content";

export default async function Home() {
  const { left, right } = await getHomePage();

  return (
    <main className="h-dvh p-4 md:p-8 flex flex-col md:flex-row gap-3 md:gap-6">
      <Link href={left.href} className="relative flex-1 overflow-hidden block group min-h-0">
        <Image
          src={left.src}
          alt={left.alt}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          priority
        />
      </Link>

      <Link href={right.href} className="relative flex-1 overflow-hidden block group min-h-0">
        <Image
          src={right.src}
          alt={right.alt}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          priority
        />
      </Link>
    </main>
  );
}
