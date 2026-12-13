import Link from "next/link";
import { ArrowLeft, CalendarCheck } from "lucide-react";

export function NotFoundContent() {
  return (
    <section className="container-x flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="eyebrow">Page not found</p>
      <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">We couldn’t find that page</h1>
      <p className="mt-4 max-w-md text-lg text-muted">It may have moved. Try one of these instead.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to home
        </Link>
        <Link href="/book" className="btn-outline">
          <CalendarCheck className="h-4 w-4" aria-hidden="true" /> Book an appointment
        </Link>
      </div>
    </section>
  );
}
