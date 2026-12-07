import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative z-30 flex min-h-[100svh] flex-col items-start justify-center bg-ink px-5 md:px-10">
      <p className="mono mb-6 text-violet">Error 404</p>
      <h1 className="display chrome text-[18vw] md:text-[12vw]">LOST IN<br />SPACE.</h1>
      <p className="mt-8 max-w-sm text-silver/70">That page doesn&apos;t exist, or it has moved.</p>
      <Link href="/" className="mono mt-10 rounded-full bg-white px-7 py-4 text-black transition-colors hover:bg-violet hover:text-white">Back to home</Link>
    </main>
  );
}
