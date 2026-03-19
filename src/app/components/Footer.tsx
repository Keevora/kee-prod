import { KeevorLogo } from "./KeevorLogo";
import { Twitter, Linkedin, Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";

const footerLinks = {
  Product: ["Features", "Pricing", "Security", "How It Works", "Roadmap", "Changelog"],
  Company: ["About Us", "Careers", "Press Kit", "Blog", "Partnerships", "Contact"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "GDPR", "Security Policy"],
  Resources: ["Help Center", "Documentation", "Estate Planning Guide", "Legacy Checklist", "Webinars", "API Docs"],
};

export function Footer() {
  return (
    <footer className="bg-[#0d1b3e] text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <KeevorLogo size={38} />
              <div>
                <p className="text-white font-bold text-xl">Keevora</p>
                <p className="text-[#3cbfb0] text-xs">Keep what matters. Forever.</p>
              </div>
            </div>
            <p className="text-[#8fa3be] text-sm leading-relaxed mb-6 max-w-xs">
              The most trusted digital legacy vault. Protect your most important documents,
              memories, and messages — encrypted and accessible to those you love.
            </p>

            {/* Contact */}
            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2 text-[#8fa3be] text-sm">
                <Mail size={14} className="text-[#3cbfb0]" />
                <span>support@keevora.com</span>
              </div>
              <div className="flex items-center gap-2 text-[#8fa3be] text-sm">
                <Phone size={14} className="text-[#3cbfb0]" />
                <span>+1 (800) KEE-VORA</span>
              </div>
              <div className="flex items-center gap-2 text-[#8fa3be] text-sm">
                <MapPin size={14} className="text-[#3cbfb0]" />
                <span>San Francisco, CA · London · Lagos</span>
              </div>
            </div>

            {/* Social */}
            <div className="flex items-center gap-3">
              {[
                { Icon: Twitter, href: "#" },
                { Icon: Linkedin, href: "#" },
                { Icon: Facebook, href: "#" },
                { Icon: Instagram, href: "#" },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-8 h-8 bg-white/10 hover:bg-[#3cbfb0] rounded-lg flex items-center justify-center transition-colors duration-200"
                >
                  <Icon size={15} className="text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <p className="text-white font-semibold text-sm mb-4">{category}</p>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[#8fa3be] hover:text-[#3cbfb0] text-sm transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#8fa3be] text-sm">
            © {new Date().getFullYear()} Keevora, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-[#3cbfb0] rounded-full animate-pulse" />
            <span className="text-[#8fa3be] text-sm">All systems operational · 99.99% uptime</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="text-[#8fa3be] hover:text-[#3cbfb0] text-sm transition-colors">Privacy</a>
            <a href="#" className="text-[#8fa3be] hover:text-[#3cbfb0] text-sm transition-colors">Terms</a>
            <a href="#" className="text-[#8fa3be] hover:text-[#3cbfb0] text-sm transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
