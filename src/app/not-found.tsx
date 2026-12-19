import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-[960px] flex-col items-center px-4 py-16 text-center sm:px-6 lg:py-22">
      <div className="w-full max-w-[320px] overflow-hidden rounded-2xl border-2 border-ink bg-ivory-deep shadow-[8px_8px_0_#141311]">
        <img
          src="/images/not-found-wolf.webp"
          alt="Close-up studio photograph of the ceramic wolf mascot with grey ears and cream paws holding up an empty white film slide frame"
          width={1024}
          height={1024}
          className="aspect-square w-full object-cover"
        />
      </div>

      <span className="mt-7 font-mono text-xs font-bold uppercase tracking-[0.16em] text-tangerine">
        Error 404 · Empty slide mount
      </span>

      <h1 className="font-editorial mt-2 text-4xl font-extrabold text-ink sm:text-5xl">
        This frame is{" "}
        <em className="font-italic-accent font-normal text-[1.12em]">
          missing.
        </em>
      </h1>

      <p className="measure-prose mt-3 text-base text-ink-muted sm:text-lg">
        The page you followed may have moved or never made it into the final
        cut. Jump straight back into the studio below.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/services/"
          className="inline-flex min-h-[48px] items-center gap-1.5 rounded-full border-2 border-ink bg-tangerine px-6 py-2.5 text-sm font-extrabold text-ink shadow-[3px_3px_0_#141311] hover:bg-citron"
        >
          <span>Explore Services</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          href="/work/"
          className="inline-flex min-h-[48px] items-center rounded-full border-2 border-ink bg-ivory px-6 py-2.5 text-sm font-bold text-ink hover:bg-ivory-deep"
        >
          See Work
        </Link>
        <Link
          href="/"
          className="inline-flex min-h-[48px] items-center rounded-full bg-ink px-6 py-2.5 text-sm font-bold text-ivory hover:bg-ultramarine"
        >
          Back Home
        </Link>
      </div>
    </section>
  );
}
