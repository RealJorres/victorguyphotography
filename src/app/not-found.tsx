import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[70svh] flex-col items-start justify-center pt-32 pb-20">
      <p className="print-label">Error 404</p>
      <h1 className="mt-4 text-title text-gulf-900">This page has drifted out to sea</h1>
      <p className="lede mt-4">The link may be old or mistyped. These will get you back on course.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/real-estate" className="btn-primary">
          Real estate photography
        </Link>
        <Link href="/portraits" className="btn-outline">
          Portrait sessions
        </Link>
        <Link href="/" className="btn-outline">
          Home
        </Link>
      </div>
    </section>
  );
}
