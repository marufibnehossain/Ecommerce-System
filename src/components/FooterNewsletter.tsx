"use client";

import Button from "@/components/Button";

export default function FooterNewsletter() {
  return (
    <div className="relative min-h-[260px] bg-[#1e3a5f] text-white overflow-hidden">
      <div className="relative z-10 h-full w-full flex flex-col justify-center px-6 md:px-10 py-8 gap-4">
        <p className="font-sans text-xs uppercase tracking-[0.25em] text-white/70">
          Subscribe to our Newsletter
        </p>
        <p className="font-sans text-lg md:text-xl font-semibold max-w-xs">
          Get the latest products, tips, and offers.
        </p>
        <form
          className="mt-2 flex flex-col sm:flex-row gap-3 max-w-md"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            required
            placeholder="Email address"
            className="flex-1 border border-white/40 bg-white/10 px-3 py-2 font-sans text-sm text-white placeholder:text-white/70 focus:outline-none focus:ring-2 focus:ring-[#CFFF40]"
          />
          <Button type="submit" variant="hero" className="bg-[#CFFF40] text-sage-dark px-5 py-2">
            Subscribe
          </Button>
        </form>
      </div>
    </div>
  );
}

