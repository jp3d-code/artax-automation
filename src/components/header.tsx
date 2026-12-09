"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./logo";

type NavLink = { href: string; label: string };

export function Header({ links, quote }: { links: NavLink[]; quote: NavLink }) {
  const path = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    function update() {
      if (desktop.matches) dialog.current?.close();
    }
    desktop.addEventListener("change", update);
    return () => desktop.removeEventListener("change", update);
  }, []);

  function current(href: string) {
    return path === href || (href !== "/" && path.startsWith(`${href}/`));
  }

  function renderLinks(inDialog = false) {
    return links.map(({ href, label }) => (
      <Link
        key={href}
        href={href}
        aria-current={path === href ? "page" : current(href) ? "location" : undefined}
        onClick={inDialog ? () => dialog.current?.close() : undefined}
      >
        {label}
        {inDialog && <ArrowUpRight size={17} aria-hidden="true" />}
      </Link>
    ));
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" aria-label="Artax Automation · Inicio" className="brand-link"><Logo /></Link>
        <nav className="desktop-nav" aria-label="Navegación principal">{renderLinks()}</nav>
        <Link href={quote.href} className="button button-primary header-quote" aria-current={current(quote.href) ? "page" : undefined}>
          {quote.label}<ArrowUpRight size={17} aria-hidden="true" />
        </Link>
        <button
          ref={trigger}
          type="button"
          aria-label="Abrir menú"
          aria-haspopup="dialog"
          aria-controls="menu-movil"
          aria-expanded={open}
          className="menu-toggle"
          onClick={() => {
            dialog.current?.showModal();
            closeButton.current?.focus();
            setOpen(true);
          }}
        >
          <Menu size={25} aria-hidden="true" />
        </button>
      </div>
      <dialog
        ref={dialog}
        className="mobile-dialog"
        id="menu-movil"
        aria-label="Menú principal"
        onClose={() => {
          setOpen(false);
          if (trigger.current?.getClientRects().length) trigger.current.focus();
        }}
      >
        <div className="mobile-dialog-top">
          <Logo />
          <button ref={closeButton} className="menu-toggle" type="button" aria-label="Cerrar menú" onClick={() => dialog.current?.close()}>
            <X size={24} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Navegación principal" className="mobile-nav">{renderLinks(true)}</nav>
        <Link href={quote.href} className="button button-primary" onClick={() => dialog.current?.close()} aria-current={current(quote.href) ? "page" : undefined}>
          {quote.label}<ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </dialog>
    </header>
  );
}
