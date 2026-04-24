import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3">
      <img src="/assets/logo.png" alt="Nauc.io" className="h-auto w-32" />
    </Link>
  );
}
