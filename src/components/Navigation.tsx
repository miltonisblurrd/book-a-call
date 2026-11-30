"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const SERVICE_LINKS = [
  { href: "/services/branding", label: "Branding" },
  { href: "/services/websites", label: "Website/Landing Pages" },
  { href: "/services/operating-systems", label: "Operating Systems" },
] as const;

const INDUSTRY_LINKS = [
  { href: "/industries/closets", label: "Closet companies" },
  { href: "/industries/hvac", label: "HVAC" },
  { href: "/industries/plumbing", label: "Plumbing" },
  { href: "/industries/construction", label: "Construction" },
  { href: "/industries/logistics", label: "Logistics" },
  { href: "/industries/ecommerce", label: "eCommerce" },
  { href: "/industries/social-media", label: "Social Media" },
  { href: "/industries/blockchain", label: "Blockchain/Web3" },
  { href: "/industries/startups", label: "Startups" },
  { href: "/industries/saas", label: "SaaS" },
  { href: "/industries/nonprofit", label: "Non-Profit" },
  { href: "/industries/marketplace", label: "Marketplace" },
] as const;

export default function Navigation() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  const isServicesActive = isActive("/services");
  const isIndustriesActive = isActive("/industries");
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setIndustriesOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("mobile-nav-open", mobileOpen);
    return () => document.body.classList.remove("mobile-nav-open");
  }, [mobileOpen]);

  return (
    <nav className="nav-master">
      <div className="nav-top">
        <div className="container home">
          <div className="wrapper-header nav-top-row">
            <Link href="/" className="nav-brand-link" aria-label="BLURRD Studio home">
              <div
                className="image-blurrd"
                data-rive-url="/logo.riv"
                data-rive-state-machine="State Machine 1"
                data-rive-artboard="Artboard"
                data-rive-autoplay="true"
                data-rive-is-touch-scroll-enabled="false"
                data-rive-automatically-handle-events="false"
                data-rive-fit="contain"
                data-rive-alignment="center"
                data-animation-type="rive"
              >
                <canvas style={{ height: "100%", width: "100%" }} />
              </div>
            </Link>

            <button
              type="button"
              className={`mobile-nav-toggle${mobileOpen ? " is-open" : ""}`}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-panel"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </div>

      <div className="nav-bottom nav-bottom-desktop">
        <div className="container home">
          <div className="grid-navigation">
            <Link
              id="w-node-dd165d71-daff-afae-de91-3b451ed6c7e0-1ed6c7d6"
              href="/"
              aria-current={pathname === "/" ? "page" : undefined}
              className={`link-nav w-inline-block${pathname === "/" ? " w--current" : ""}`}
            >
              <h2 className="h2">Home</h2>
            </Link>
            <div
              className={`link-nav u-border-left-none w-dropdown${servicesOpen ? " w--open" : ""}${isServicesActive ? " w--current" : ""}`}
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <div
                className="dropdown-toggle w-dropdown-toggle"
                onClick={() => setServicesOpen((v) => !v)}
              >
                <div className="icon-nav-dropdown w-icon-dropdown-toggle" />
                <Link
                  href="/services"
                  className="h2"
                  onClick={(event) => event.stopPropagation()}
                >
                  Services
                </Link>
              </div>
              <nav
                className={`dropdown-list w-dropdown-list${servicesOpen ? " w--open" : ""}`}
              >
                {SERVICE_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={pathname === link.href ? "page" : undefined}
                    className={`h2 u-underline-none u-mb-1${pathname === link.href ? " w--current" : ""}`}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
            <div
              className={`link-nav u-border-left-none w-dropdown${industriesOpen ? " w--open" : ""}${isIndustriesActive ? " w--current" : ""}`}
              onMouseEnter={() => setIndustriesOpen(true)}
              onMouseLeave={() => setIndustriesOpen(false)}
            >
              <div
                className="dropdown-toggle w-dropdown-toggle"
                onClick={() => setIndustriesOpen((v) => !v)}
              >
                <div className="icon-nav-dropdown w-icon-dropdown-toggle" />
                <Link
                  href="/industries"
                  className="h2"
                  onClick={(event) => event.stopPropagation()}
                >
                  Industries
                </Link>
              </div>
              <nav
                className={`dropdown-list w-dropdown-list${industriesOpen ? " w--open" : ""}`}
              >
                {INDUSTRY_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="h2 u-underline-none u-mb-1"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
            <Link
              id="w-node-dd165d71-daff-afae-de91-3b451ed6c7ef-1ed6c7d6"
              href="/about"
              aria-current={isActive("/about") ? "page" : undefined}
              className={`link-nav u-border-left-none w-inline-block${isActive("/about") ? " w--current" : ""}`}
            >
              <h2 className="h2">About</h2>
            </Link>
            <Link
              id="w-node-dd165d71-daff-afae-de91-3b451ed6c7f2-1ed6c7d6"
              href="/blog"
              aria-current={isActive("/blog") ? "page" : undefined}
              className={`link-nav u-border-left-none w-inline-block${isActive("/blog") ? " w--current" : ""}`}
            >
              <h2 className="h2">Blog</h2>
            </Link>
          </div>
        </div>
      </div>

      <div
        id="mobile-nav-panel"
        className={`mobile-nav-panel${mobileOpen ? " is-open" : ""}`}
      >
        <div className="mobile-nav-links">
          <Link href="/" className={pathname === "/" ? "is-active" : undefined}>
            Home
          </Link>
          <Link
            href="/services"
            className={isServicesActive ? "is-active" : undefined}
          >
            Services
          </Link>
          {SERVICE_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`mobile-nav-sublink${pathname === link.href ? " is-active" : ""}`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/industries"
            className={isIndustriesActive ? "is-active" : undefined}
          >
            Industries
          </Link>
          {INDUSTRY_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="mobile-nav-sublink">
              {link.label}
            </Link>
          ))}
          <Link
            href="/about"
            className={isActive("/about") ? "is-active" : undefined}
          >
            About
          </Link>
          <Link
            href="/blog"
            className={isActive("/blog") ? "is-active" : undefined}
          >
            Blog
          </Link>
          <Link href="/faqs">FAQs</Link>
          <Link href="/book-a-call" className="mobile-nav-cta">
            Start a Project
          </Link>
        </div>
      </div>
    </nav>
  );
}
