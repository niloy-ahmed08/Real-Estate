
import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router";
import type { NavLinkRenderProps } from "react-router";
import type { KeyboardEvent } from "react";

import {
  FiMenu,
  FiX,
  FiArrowUpRight,
  FiPhone,
  FiMail,
  FiUser,
} from "react-icons/fi";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Properties", path: "/property" },
  { name: "Projects", path: "/project" },
  { name: "About Us", path: "/aboutus" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  // Scroll effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);

    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Route change হলে menu বন্ধ
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Body scroll lock + Escape key
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isMenuOpen]);

  // Desktop active link style
  const desktopLink = ({ isActive }: NavLinkRenderProps) =>
    `relative py-2 text-[13px] font-medium tracking-wide transition-colors duration-300
     after:absolute after:left-0 after:-bottom-0.5 after:h-[1.5px] after:bg-[#B18A58]
     after:transition-all after:duration-300
     ${
       isActive
         ? "text-[#B18A58] after:w-full"
         : "text-[#484640] hover:text-[#B18A58] after:w-0 hover:after:w-full"
     }`;

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top info bar */}
      <div
        className={`hidden lg:block bg-[#252525] text-white/80 transition-all duration-300 overflow-hidden ${
          scrolled ? "max-h-0" : "max-h-10"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-12 h-10 flex items-center justify-between text-[11px] tracking-wide">
          <div className="flex items-center gap-6">
            <a
              href="tel:+8801700000000"
              className="flex items-center gap-2 hover:text-[#B18A58] transition-colors"
            >
              <FiPhone size={12} /> +880 1700-000000
            </a>

            <a
              href="mailto:info@estora.com"
              className="flex items-center gap-2 hover:text-[#B18A58] transition-colors"
            >
              <FiMail size={12} /> info@estora.com
            </a>
          </div>

          <p className="text-white/60">
            Sat – Thu : 9:00 AM – 7:00 PM
          </p>
        </div>
      </div>

      {/* Main navbar */}
      <div
        className={`bg-white border-b border-[#EAE7E1] transition-shadow duration-300 ${
          scrolled ? "shadow-[0_4px_24px_rgba(0,0,0,0.06)]" : ""
        }`}
      >
        <nav
          aria-label="Main navigation"
          className={`max-w-[1440px] mx-auto px-6 lg:px-12 flex items-center justify-between transition-all duration-300 ${
            scrolled ? "h-[72px]" : "h-[88px]"
          }`}
        >
          {/* Logo */}
          <Link to="/" className="flex flex-col" aria-label="Estora home">
            <span className="text-[25px] font-semibold tracking-[0.12em] text-[#242424]">
              ESTORA<span className="text-[#B18A58]">.</span>
            </span>

            <span className="text-[9px] tracking-[0.32em] text-[#77736D] uppercase">
              Real Estate & Properties
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-9">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                className={desktopLink}
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Desktop actions */}
          <div className="hidden lg:flex items-center gap-5">
            <Link
              to="/login"
              className="flex items-center gap-2 text-[13px] font-medium text-[#484640] hover:text-[#B18A58] transition-colors"
            >
              <FiUser size={15} /> Login
            </Link>

            <Link
              to="/contact"
              className="group flex items-center gap-3 bg-[#252525] text-white px-6 py-3.5 text-[12px] tracking-wide hover:bg-[#B18A58] transition-all duration-300"
            >
              Get In Touch

              <FiArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsMenuOpen((p) => !p)}
            className="lg:hidden text-[#252525] text-2xl p-1"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </nav>
      </div>

      {/* Mobile overlay */}
      <div
        onClick={() => setIsMenuOpen(false)}
        className={`lg:hidden fixed inset-0 top-[88px] bg-black/40 transition-opacity duration-300 ${
          isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Mobile menu */}
      <div
        className={`lg:hidden absolute left-0 right-0 bg-white overflow-hidden transition-all duration-300 ${
          isMenuOpen ? "max-h-[520px] border-b border-[#EAE7E1]" : "max-h-0"
        }`}
      >
        <div className="px-6 py-6 flex flex-col">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }: NavLinkRenderProps) =>
                `py-3.5 text-sm font-medium border-b border-[#F1EEE8] ${
                  isActive ? "text-[#B18A58]" : "text-[#484640]"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          <div className="mt-6 flex flex-col gap-3">
            <Link
              to="/login"
              className="flex items-center justify-center gap-2 border border-[#252525] text-[#252525] py-3 text-sm"
            >
              <FiUser size={15} /> Login
            </Link>

            <Link
              to="/contact"
              className="flex items-center justify-center gap-2 bg-[#252525] text-white py-3 text-sm"
            >
              Get In Touch <FiArrowUpRight />
            </Link>
          </div>

          <a
            href="tel:+8801700000000"
            className="mt-5 flex items-center justify-center gap-2 text-xs text-[#77736D]"
          >
            <FiPhone size={13} /> +880 1700-000000
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
