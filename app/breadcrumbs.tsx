import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function Breadcrumbs({
  current,
  parents = [],
}: {
  current: string;
  parents?: { label: string; href: string }[];
}) {
  return (
    <nav aria-label="Jejak navigasi" className="breadcrumbs">
      <ol>
        {[{ href: "/", label: "Beranda" }, ...parents].map(
          ({ href, label }) => (
            <li key={href}>
              <Link href={href}>{label}</Link>
              <ChevronRight size={14} aria-hidden />
            </li>
          ),
        )}
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}
