import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="border-t hairline py-10">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 text-[12px] text-ink-muted sm:flex-row sm:items-center lg:px-10">
        <p className="font-mono tracking-wide">
          © {new Date().getFullYear()} · {profile.name}
        </p>
        <p className="font-mono tracking-wide">
          Built in {profile.location} · Set in Instrument Serif & Inter
        </p>
      </div>
    </footer>
  )
}
