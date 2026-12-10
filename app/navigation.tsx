"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, Moon, Sun, X } from "lucide-react";

const navigation = [
  ["/", "Beranda"],
  ["/magang", "Karir"],
  ["/talent-pool", "Talent Pool"],
  ["/tentang", "Tentang"],
  ["/wawasan", "Wawasan"],
];

function Brand() {
  return (
    <Link href="/" className="brand" aria-label="SEAL, beranda">
      <img
        src="/media/seal.png"
        alt=""
        width={320}
        height={102}
        className="brand-on-light"
      />
      <img
        src="/media/seal-light.png"
        alt=""
        width={320}
        height={102}
        className="brand-on-dark"
      />
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(false);
  const [dark, setDark] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function sync() {
      setDark(document.documentElement.dataset.theme === "dark");
    }
    sync();
    const pref = window.matchMedia("(prefers-color-scheme: dark)");
    const follow = () => {
      try {
        if (localStorage.getItem("seal-theme")) return;
      } catch {}
      document.documentElement.dataset.theme = pref.matches ? "dark" : "light";
      sync();
    };
    pref.addEventListener("change", follow);
    return () => pref.removeEventListener("change", follow);
  }, []);
  useEffect(() => {
    if (pathname !== "/") return;
    const header = headerRef.current;
    if (!header) return;

    function syncScroll() {
      header?.toggleAttribute("data-scrolled", window.scrollY > 12);
    }
    syncScroll();
    window.addEventListener("scroll", syncScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", syncScroll);
      header.removeAttribute("data-scrolled");
    };
  }, [pathname]);
  useEffect(() => {
    setExpanded(false);
  }, [pathname]);
  useEffect(() => {
    if (!expanded) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setExpanded(false);
        trigger.current?.focus();
      }
    };
    const clickOutside = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) {
        setExpanded(false);
      }
    };
    document.addEventListener("keydown", key);
    document.addEventListener("mousedown", clickOutside);
    const desktop = matchMedia("(min-width: 981px)");
    const resize = () => {
      if (desktop.matches) setExpanded(false);
    };
    desktop.addEventListener("change", resize);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("mousedown", clickOutside);
      desktop.removeEventListener("change", resize);
    };
  }, [expanded]);
  const toggleTheme = () => {
    const value =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = value;
    setDark(value === "dark");
    try {
      localStorage.setItem("seal-theme", value);
    } catch {}
  };
  const links = navigation.map(([url, label]) => {
    const active =
      url === "/"
        ? pathname === "/"
        : pathname === url || pathname?.startsWith(url + "/");
    return (
      <Link
        className="nav-link"
        key={url}
        href={url}
        aria-current={
          active ? (pathname === url ? "page" : "location") : undefined
        }
        onClick={() => setExpanded(false)}
      >
        {label}
      </Link>
    );
  });
  const contactLink = (
    <Link
      className="btn secondary nav-contact"
      href="/kontak"
      aria-current={pathname === "/kontak" ? "page" : undefined}
      onClick={() => setExpanded(false)}
    >
      <MessageCircle size={16} strokeWidth={1.8} aria-hidden />
      Kontak
    </Link>
  );
  return (
    <header ref={headerRef} className="site-head">
      <div className="wrap nav-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Navigasi utama">
          {links}
        </nav>
        <div className="head-actions">
          <button
            type="button"
            className="theme-toggle"
            aria-label={dark ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
            title={dark ? "Mode terang" : "Mode gelap"}
            onClick={toggleTheme}
          >
            <Sun className="sun-icon" size={19} />
            <Moon className="moon-icon" size={18} />
          </button>
          {contactLink}
          <button
            ref={trigger}
            type="button"
            className="menu-toggle"
            aria-controls="mobile-menu"
            aria-expanded={expanded}
            aria-label={expanded ? "Tutup menu" : "Buka menu"}
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? (
              <X size={22} aria-hidden />
            ) : (
              <Menu size={22} aria-hidden />
            )}
          </button>
        </div>
      </div>
      <nav
        className="mobile-menu"
        id="mobile-menu"
        aria-label="Navigasi seluler"
        hidden={!expanded}
      >
        {links}
        {contactLink}
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-foot">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-intro">
            <Brand />
            <p>Social Economic Accelerator Lab</p>
            <span>
              KEK Singhasari, Kabupaten Malang
              <br />
              Jawa Timur, Indonesia
            </span>
          </div>
          <div>
            <h3>Halaman SEAL</h3>
            <Link href="/tentang">Tentang SEAL</Link>
            <Link href="/#program">Program</Link>
            <Link href="/magang">Karir</Link>
            <Link href="/talent-pool">Talent Pool</Link>
          </div>
          <div>
            <h3>Organisasi</h3>
            <Link href="/tentang#mitra">Mitra SEAL</Link>
            <Link href="/tentang#capaian">Capaian</Link>
            <Link href="/#cerita-peserta">Cerita peserta</Link>
            <Link href="/wawasan">Wawasan</Link>
          </div>
          <div>
            <h3>Kontak</h3>
            <Link href="/kontak">Hubungi SEAL</Link>
            <a href="mailto:contact@seal.or.id">contact@seal.or.id</a>
            <a href="https://www.instagram.com/seal.or.id/">Instagram</a>
          </div>
        </div>
        <div className="foot-base">
          <span>© 2026 Social Economic Accelerator Lab</span>
        </div>
      </div>
    </footer>
  );
}
