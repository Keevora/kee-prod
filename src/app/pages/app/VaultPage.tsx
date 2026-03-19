import { useState } from "react";
import { useNavigate } from "react-router";
import { Plus, Search, Lock, ChevronRight, Filter } from "lucide-react";

type Category = "All" | "Credentials" | "Crypto" | "Legal" | "Banking" | "Insurance" | "Instructions" | "API Keys";

const categories: Category[] = ["All", "Credentials", "Crypto", "Legal", "Banking", "Insurance", "Instructions", "API Keys"];

const vaultItems = [
  { id: 1, emoji: "🔐", category: "Credentials" as Category, title: "Coinbase Exchange", detail: "john.adeyemi@gmail.com", beneficiary: "Sarah (Wife)", encrypted: true, date: "Mar 2026" },
  { id: 2, emoji: "🌱", category: "Crypto" as Category, title: "Ledger Nano Seed Phrase", detail: "24-word recovery phrase", beneficiary: "James (Son)", encrypted: true, date: "Mar 2026" },
  { id: 3, emoji: "📄", category: "Legal" as Category, title: "Last Will & Testament", detail: "PDF Document", beneficiary: "All", encrypted: true, date: "Feb 2026" },
  { id: 4, emoji: "🏦", category: "Banking" as Category, title: "GTBank Account", detail: "Account: 012XXXXXX", beneficiary: "Sarah (Wife)", encrypted: true, date: "Feb 2026" },
  { id: 5, emoji: "🏦", category: "Banking" as Category, title: "Zenith Bank Investment", detail: "Investment portfolio", beneficiary: "Sarah (Wife)", encrypted: true, date: "Jan 2026" },
  { id: 6, emoji: "🛡", category: "Insurance" as Category, title: "Life Insurance Policy", detail: "Policy #LI-2024-789", beneficiary: "All", encrypted: true, date: "Jan 2026" },
  { id: 7, emoji: "💌", category: "Instructions" as Category, title: "Letter to My Children", detail: "Personal message", beneficiary: "James (Son)", encrypted: true, date: "Dec 2025" },
  { id: 8, emoji: "🔑", category: "API Keys" as Category, title: "AWS API Credentials", detail: "Production access keys", beneficiary: "Business Partner", encrypted: true, date: "Dec 2025" },
  { id: 9, emoji: "₿", category: "Crypto" as Category, title: "Bitcoin Cold Wallet", detail: "Electrum wallet backup", beneficiary: "James (Son)", encrypted: true, date: "Nov 2025" },
  { id: 10, emoji: "🔐", category: "Credentials" as Category, title: "Gmail Recovery", detail: "Backup recovery codes", beneficiary: "Sarah (Wife)", encrypted: true, date: "Nov 2025" },
  { id: 11, emoji: "📋", category: "Instructions" as Category, title: "Business Handover Plan", detail: "Step-by-step instructions", beneficiary: "Business Partner", encrypted: true, date: "Oct 2025" },
  { id: 12, emoji: "🔑", category: "API Keys" as Category, title: "Shopify Store Keys", detail: "Admin + API access", beneficiary: "Business Partner", encrypted: true, date: "Oct 2025" },
];

const categoryColors: Record<string, string> = {
  Credentials: "bg-yellow-500/20 text-yellow-300",
  Crypto: "bg-green-500/20 text-green-300",
  Legal: "bg-blue-500/20 text-blue-300",
  Banking: "bg-purple-500/20 text-purple-300",
  Insurance: "bg-orange-500/20 text-orange-300",
  Instructions: "bg-pink-500/20 text-pink-300",
  "API Keys": "bg-red-500/20 text-red-300",
};

export function VaultPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filtered = vaultItems.filter((item) => {
    const matchCat = activeCategory === "All" || item.category === activeCategory;
    const matchSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="px-5 pt-2 pb-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-white font-black" style={{ fontSize: "1.4rem" }}>My Vault</h2>
          <p className="text-[#8fa3be] text-xs">{vaultItems.length} encrypted items</p>
        </div>
        <button
          onClick={() => navigate("/app/vault/new")}
          className="flex items-center gap-1.5 bg-[#3cbfb0] text-white px-4 py-2 rounded-xl text-sm font-semibold border-none cursor-pointer hover:bg-[#5dd5c7] transition-colors shadow-lg shadow-[#3cbfb0]/20"
        >
          <Plus size={16} />
          Add
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8fa3be]" />
        <input
          type="text"
          placeholder="Search vault..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder-[#8fa3be] text-sm focus:outline-none focus:border-[#3cbfb0] transition-colors"
        />
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-3 mb-4" style={{ scrollbarWidth: "none" }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold border-none cursor-pointer transition-all ${
              activeCategory === cat
                ? "bg-[#3cbfb0] text-white shadow-lg shadow-[#3cbfb0]/20"
                : "bg-white/8 text-[#8fa3be] hover:bg-white/12"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Stats strip */}
      <div className="grid grid-cols-3 gap-2 mb-5">
        {[
          { label: "Total", value: vaultItems.length, color: "text-white" },
          { label: "Assigned", value: vaultItems.filter(i => i.beneficiary !== "All").length, color: "text-[#3cbfb0]" },
          { label: "Encrypted", value: vaultItems.length, color: "text-[#5dd5c7]" },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-white/5 border border-white/8 rounded-xl p-3 text-center">
            <p className={`font-black text-lg ${color}`}>{value}</p>
            <p className="text-[#8fa3be] text-[10px]">{label}</p>
          </div>
        ))}
      </div>

      {/* Items list */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-4">
            <Lock size={28} className="text-[#8fa3be]" />
          </div>
          <p className="text-white font-semibold mb-1">No items found</p>
          <p className="text-[#8fa3be] text-sm">Try a different search or category</p>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3 bg-white/5 border border-white/8 rounded-xl p-3.5 cursor-pointer hover:bg-white/10 hover:border-[#3cbfb0]/30 transition-all active:scale-[0.98]"
            >
              <div className={`w-11 h-11 rounded-xl ${categoryColors[item.category]} flex items-center justify-center text-xl flex-shrink-0`}>
                {item.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-white text-sm font-semibold truncate">{item.title}</p>
                </div>
                <p className="text-[#8fa3be] text-xs truncate">{item.detail}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-md ${categoryColors[item.category]}`}>
                    {item.category}
                  </span>
                  <span className="text-[#8fa3be] text-[10px]">→ {item.beneficiary}</span>
                </div>
              </div>
              <div className="flex flex-col items-center gap-1.5 flex-shrink-0">
                <Lock size={13} className="text-[#3cbfb0]" />
                <ChevronRight size={14} className="text-[#8fa3be]" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
