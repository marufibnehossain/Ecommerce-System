import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export default function HomeHero() {
  return (
    <section className="relative min-h-[50vh] md:min-h-[60vh] w-full flex items-center justify-center bg-gradient-to-b from-[#E9E6E3] to-bg">
      <div className="mx-auto max-w-[1315px] px-4 md:px-6 w-full text-center py-16 md:py-24">
        <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-text leading-tight mb-4">
          Welcome to {siteConfig.name}
        </h1>
        <p className="font-sans text-base md:text-lg text-muted max-w-2xl mx-auto mb-8">
          {siteConfig.tagline}
        </p>
        <Link
          href="/products"
          className="inline-flex items-center justify-center px-8 py-3.5 rounded-none bg-[#CFFF40] text-sage-dark font-sans text-sm font-semibold hover:opacity-95 transition-opacity"
        >
          Shop Now
        </Link>
      </div>
    </section>
  );
}
