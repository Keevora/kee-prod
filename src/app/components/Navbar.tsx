import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { KeevorLogo } from "./KeevorLogo";
import { useNavigate } from "react-router";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Security", href: "#security" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#0d1b3e]/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-3 cursor-pointer"
          >
            <KeevorLogo size={38} />
            <div className="flex flex-col leading-none">
              <span className="text-white font-bold text-xl tracking-tight">Keevora</span>
              <span className="text-[#3cbfb0] text-[10px] tracking-widest uppercase font-medium hidden sm:block">
                Keep what matters. Forever.
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNav(link.href)}
                className="text-[#d0d8e4] hover:text-[#3cbfb0] transition-colors text-sm font-medium cursor-pointer bg-transparent border-none"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button
              className="text-[#d0d8e4] hover:text-white text-sm font-medium transition-colors bg-transparent border-none cursor-pointer px-3 py-2"
              onClick={() => navigate("/app")}
            >
              Sign In
            </button>
            <button
              onClick={() => navigate("/onboarding")}
              className="bg-[#3cbfb0] hover:bg-[#5dd5c7] text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 shadow-lg shadow-[#3cbfb0]/20 cursor-pointer border-none"
            >
              Get Started Free
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-white p-2 border-none bg-transparent cursor-pointer"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0d1b3e]/98 backdrop-blur-md border-t border-white/10">
          <div className="px-4 py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNav(link.href)}
                className="text-[#d0d8e4] hover:text-[#3cbfb0] text-base font-medium text-left transition-colors bg-transparent border-none cursor-pointer py-2"
              >
                {link.label}
              </button>
            ))}
            <div className="flex flex-col gap-3 pt-4 border-t border-white/10">
              <button
                className="text-[#d0d8e4] text-base font-medium text-left bg-transparent border-none cursor-pointer py-2"
                onClick={() => navigate("/app")}
              >
                Sign In
              </button>
              <button
                onClick={() => navigate("/onboarding")}
                className="bg-[#3cbfb0] hover:bg-[#5dd5c7] text-white px-5 py-3 rounded-lg text-base font-semibold transition-all duration-200 cursor-pointer border-none text-center"
              >
                Get Started Free
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}