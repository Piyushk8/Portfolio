import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import NavBar from "@/Components/NavBar";
import { SoundLayer } from "@/Components/SoundLayer";

export const metadata: Metadata = {
  title: "Blog | Piyush Kumar",
  description: "Notes on systems, interfaces and the things I build. Coming soon.",
};

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <NavBar />
      <SoundLayer />

      <main className="mx-auto flex min-h-screen max-w-[1440px] flex-col justify-center px-5 py-32 md:px-16">
        <p className="section-label">Blog</p>

        <h1 className="mt-4 max-w-[16ch] text-[clamp(3rem,7vw,6rem)] uppercase">
          Coming <span className="text-accent">soon</span>
        </h1>

        <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-ink-2">
          Writing about the systems I build, the interfaces I refine, and the bugs that taught me
          something. First posts are in the works.
        </p>

        <div className="mt-10">
          <Link href="/" className="btn-primary">
            <ArrowLeft size={17} aria-hidden="true" /> Back to portfolio
          </Link>
        </div>
      </main>
    </div>
  );
}
