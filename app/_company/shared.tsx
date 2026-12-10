import type { ReactNode } from "react";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import Breadcrumbs from "../breadcrumbs";

export const mediaPath = (name: string) => `/media/company/${name}.webp`;

export function PageTitle({
  current,
  title,
  intro,
}: {
  current: string;
  title: string;
  intro: string;
}) {
  return (
    <header className="cp-title">
      <div className="wrap">
        <Breadcrumbs current={current} />
        <h1>{title}</h1>
        <p className="cp-lead">{intro}</p>
      </div>
    </header>
  );
}

export function SourceLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a className="cp-source" href={href}>
      <BookOpen size={16} aria-hidden />
      {children}
    </a>
  );
}

export function ContactBand({ title, body }: { title: string; body: string }) {
  return (
    <aside className="cp-band">
      <div>
        <h2>{title}</h2>
        <p>{body}</p>
      </div>
      <Link className="btn secondary" href="/kontak">
        Hubungi SEAL
      </Link>
    </aside>
  );
}
