import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Retired Teacher, 68",
    avatar: "https://images.unsplash.com/photo-1579171817110-e4aa2d543305?w=80&h=80&fit=crop&crop=face",
    quote:
      "After my husband passed without any organized records, I swore I'd never put my children through that. Keevora gave me peace of mind I didn't know I needed. Everything is there — the will, the accounts, the letters for my grandchildren.",
    rating: 5,
  },
  {
    name: "James Adeyemi",
    role: "Estate Attorney",
    avatar: "https://images.unsplash.com/photo-1760462488320-ec9512f924bd?w=80&h=80&fit=crop&crop=face",
    quote:
      "I recommend Keevora to all my estate planning clients. It's the most comprehensive digital legacy solution I've seen. The attorney collaboration portal makes my job significantly easier during difficult times.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    role: "Tech Executive, 42",
    avatar: "https://images.unsplash.com/photo-1771323994315-afc8dea2ca6b?w=80&h=80&fit=crop&crop=face",
    quote:
      "As someone in tech, I was skeptical about the zero-knowledge claims. After reviewing their security architecture, I'm genuinely impressed. This is how security should be done. I use it for my personal vault and recommend it to colleagues.",
    rating: 5,
  },
  {
    name: "Robert Chen",
    role: "Small Business Owner",
    avatar: "https://images.unsplash.com/photo-1614064642261-3ccbfafa481b?w=80&h=80&fit=crop&crop=face",
    quote:
      "The timed release feature is brilliant. I've set up instructions for my business partners in case anything happens to me. The dead switch checks in monthly, and my team knows exactly what to do. Truly a game-changer.",
    rating: 5,
  },
  {
    name: "Linda Okonkwo",
    role: "Financial Planner",
    avatar: "https://images.unsplash.com/photo-1679055245252-9764c74b9d09?w=80&h=80&fit=crop&crop=face",
    quote:
      "My clients used to scatter financial records everywhere. Now I guide everyone through Keevora onboarding as part of my service. The financial records vault is organized exactly how a fiduciary would want it.",
    rating: 5,
  },
  {
    name: "Michael Torres",
    role: "Father of Three, 45",
    avatar: "https://images.unsplash.com/photo-1763316261680-54f550321f55?w=80&h=80&fit=crop&crop=face",
    quote:
      "I wrote individual letters to each of my kids to be opened on their wedding day. The thought that these words will reach them no matter what — that alone is worth every penny of the subscription.",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-[#f0f4fa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-[#1a3a6b]/10 border border-[#1a3a6b]/20 rounded-full px-4 py-1.5 mb-5">
            <span className="text-[#1a3a6b] text-sm font-semibold">Real Stories</span>
          </div>
          <h2 className="text-[#0d1b3e] mb-5" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 800 }}>
            Families Trust Keevora
          </h2>
          <p className="text-[#8fa3be] text-lg leading-relaxed">
            Hear from real people who've taken control of their digital legacy.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-2xl p-6 border border-[#d0d8e4]/60 shadow-sm hover:shadow-xl hover:shadow-[#1a3a6b]/8 hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              {/* Quote icon */}
              <div className="w-8 h-8 bg-[#3cbfb0]/15 rounded-lg flex items-center justify-center mb-4">
                <Quote size={14} className="text-[#3cbfb0]" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-[#3cbfb0]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote text */}
              <p className="text-[#0d1b3e] text-sm leading-relaxed flex-1 mb-5 italic">
                "{t.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-[#d0d8e4]/60">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border-2 border-[#3cbfb0]/30"
                />
                <div>
                  <p className="text-[#0d1b3e] text-sm font-semibold">{t.name}</p>
                  <p className="text-[#8fa3be] text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
