import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-line bg-ink">
      {process.env.VERCEL_ENV === "preview" && <p className="bg-safe px-4 py-2 text-center text-xs text-ink">Publishing rehearsal · Test content only</p>}
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-x-5 gap-y-4 px-5 py-5 sm:px-10 lg:grid-cols-[1fr_auto_auto]">
        <Link href="/" className="flex items-center gap-3" aria-label="UnSocial Engineering home">
          <span className="relative border border-line px-2 text-3xl leading-10" aria-hidden="true">U<span className="absolute -right-2 -top-2 bg-ink text-xl text-safe [font-family:Arial,sans-serif]">↗</span></span>
          <span className="text-sm leading-tight">UnSocial<br /><span className="text-safe">Engineering</span></span>
        </Link>
        <nav aria-label="Main navigation" className="col-span-2 row-start-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:gap-x-7">
          <Link href="/scams" className="py-2 hover:text-safe">Scam stories</Link>
          <Link href="/casebook/2026" className="py-2 hover:text-safe">Casebook</Link>
          <Link href="/safety-checklist" className="py-2 hover:text-safe">Safety checklist</Link>
          <Link href="/about" className="py-2 hover:text-safe">About</Link>
        </nav>
        <Link href="/resources#act-now" className="col-start-2 row-start-1 rounded-md border border-line px-4 py-3 text-sm font-semibold text-safe hover:border-safe lg:col-start-3">Get help</Link>
      </div>
    </header>
  );
}
