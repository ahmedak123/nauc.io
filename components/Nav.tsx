import Link from "next/link";
import { Logo } from "./Logo";

const links = [
  ["HOME", "/"],
  ["COURSES", "/courses"],
  ["PROFILE", "/profile"],
  ["FRIENDS", "/friends"]
];

export function Nav() {
  return (
    <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
      <Logo />
      <nav className="hidden gap-2 text-xs font-black md:flex">
        {links.map(([label, href]) => (
          <Link key={href} className="pixel-button rounded-none bg-slate-950 px-4 py-3 text-slate-200 hover:bg-lime-500 hover:text-black" href={href}>
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
