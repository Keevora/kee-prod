import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "What happens to my vault if I don't check in?",
    a: "Keevora's inactivity trigger system monitors your logins. If you miss a check-in (configurable from 30 days to 2 years), we'll send reminders via email and SMS. If there's still no response, your designated trustees are notified according to your release settings.",
  },
  {
    q: "Can Keevora employees access my vault?",
    a: "Absolutely not. We use zero-knowledge encryption, meaning your vault is encrypted on your device before it ever reaches our servers. We never have access to your encryption keys. Even if ordered by a court, we couldn't hand over your readable data because we simply don't have it.",
  },
  {
    q: "What file types can I store in Keevora?",
    a: "You can store virtually any file type: PDFs, Word documents, spreadsheets, images (JPEG, PNG, RAW), videos (MP4, MOV), audio files (MP3, WAV), and more. Individual file sizes up to 2GB on Guardian and Legacy Pro plans.",
  },
  {
    q: "How do trustees access my vault after I'm gone?",
    a: "You define the access process when you add a trustee. Options include: immediate access with your permission, time-delayed release, inactivity-triggered access, or access requiring confirmation from multiple trustees (multi-sig approach). Each trustee only sees what you've permitted.",
  },
  {
    q: "Is my data backed up? What if Keevora shuts down?",
    a: "Your data is backed up in real-time across multiple geographically distributed encrypted data centers. We also provide a data export feature so you always have a local copy. Our escrow agreement ensures your data remains accessible even in worst-case business scenarios.",
  },
  {
    q: "Can I store cryptocurrency wallet keys in Keevora?",
    a: "Yes. Many users store hardware wallet seeds, software wallet recovery phrases, and crypto account credentials in the financial records vault. We recommend using our encrypted notes feature with the additional layer of encryption for sensitive seed phrases.",
  },
  {
    q: "What happens during the 14-day free trial?",
    a: "You get full access to all Guardian plan features for 14 days with no credit card required. At the end of the trial, you choose which plan to continue with. Your data is always yours — you can export everything at any time.",
  },
  {
    q: "Is Keevora suitable for businesses and law firms?",
    a: "Absolutely. Our Legacy Pro plan includes an attorney collaboration portal, custom branding, API access for system integration, and team management features. Many estate planning attorneys, financial advisors, and family offices use Keevora as part of their client services.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-[#3cbfb0]/10 border border-[#3cbfb0]/20 rounded-full px-4 py-1.5 mb-5">
            <span className="text-[#3cbfb0] text-sm font-semibold">Got Questions?</span>
          </div>
          <h2 className="text-[#0d1b3e] mb-4" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 800 }}>
            Frequently Asked Questions
          </h2>
          <p className="text-[#8fa3be] text-lg">
            Everything you need to know about Keevora. Can't find your answer?{" "}
            <a href="mailto:support@keevora.com" className="text-[#3cbfb0] hover:underline">
              Contact us
            </a>
            .
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`border rounded-xl overflow-hidden transition-all duration-200 ${
                openIndex === index
                  ? "border-[#3cbfb0]/40 shadow-md shadow-[#3cbfb0]/10"
                  : "border-[#d0d8e4]/60"
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left bg-transparent border-none cursor-pointer group"
              >
                <span
                  className={`font-semibold text-sm pr-4 ${
                    openIndex === index ? "text-[#1a3a6b]" : "text-[#0d1b3e]"
                  }`}
                >
                  {faq.q}
                </span>
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
                    openIndex === index
                      ? "bg-[#3cbfb0] rotate-180"
                      : "bg-[#f0f4fa] group-hover:bg-[#d0d8e4]"
                  }`}
                >
                  <ChevronDown
                    size={16}
                    className={openIndex === index ? "text-white" : "text-[#1a3a6b]"}
                  />
                </div>
              </button>
              {openIndex === index && (
                <div className="px-5 pb-5">
                  <p className="text-[#8fa3be] text-sm leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
