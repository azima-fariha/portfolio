import { ArrowDownToLine, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { profile } from "@/lib/data";

export function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-6 pt-16 pb-10 sm:pt-24">
      <div className="mb-6 flex items-center gap-5">
        <Image
          src="/avatar.jpg"
          alt={profile.name}
          width={96}
          height={96}
          priority
          className="rounded-full border border-border object-cover"
        />
        <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent">
          <MapPin size={14} />
          {profile.location} — open to opportunities
        </p>
      </div>
      <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
        {profile.name}
      </h1>
      <p className="mt-2 text-xl text-muted sm:text-2xl">{profile.title}</p>
      <p className="mt-6 max-w-2xl text-balance text-base leading-relaxed text-foreground/80 sm:text-lg">
        {profile.summary}
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Link
          href="/resume"
          className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
        >
          View résumé
        </Link>
        <a
          href={profile.resumeFile}
          download
          className="flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
        >
          <ArrowDownToLine size={16} />
          Download CV
        </a>
        <Link
          href="/#contact"
          className="px-2 text-sm font-medium text-muted transition-colors hover:text-foreground"
        >
          Get in touch →
        </Link>
      </div>
    </section>
  );
}
