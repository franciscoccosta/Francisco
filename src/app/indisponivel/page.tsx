import type { Metadata } from "next";
import { Symbol } from "@/components/Logo";
import { CLUB } from "@/lib/club";

export const metadata: Metadata = { title: "Site indisponível", robots: { index: false, follow: false } };

/** Aviso mostrado em todo o site público enquanto SITE_UNAVAILABLE estiver ligado. */
export default function Indisponivel() {
  return (
    <div className="stripes fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy px-4 py-10 text-white">
      <div className="max-w-xl text-center">
        <Symbol className="mx-auto h-20 w-auto text-yellow" />
        <p className="kicker mt-6 text-yellow">{CLUB.name}</p>
        <h1 className="display mt-3 text-5xl md:text-6xl">Site indisponível</h1>
        <p className="mt-5 text-lg leading-relaxed text-white/85">Neste momento o site está indisponível e não é possível entrar.</p>
        <p className="kicker mt-8 text-white/60">{CLUB.motto}</p>
      </div>
    </div>
  );
}
