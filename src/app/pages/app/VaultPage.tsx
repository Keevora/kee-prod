import { useState } from "react";
import { useNavigate } from "react-router";
import { Plus, Search, Lock, ChevronRight, Grid3X3, List } from "lucide-react";

type Category = "All" | "Credentials" | "Crypto" | "Legal" | "Banking" | "Insurance" | "Instructions" | "API Keys";

const categories: { key: Category; emoji: string; count: number }[] = [
  { key: "All", emoji: "🗂", count: 12 },
  { key: "Credentials", emoji: "🔐", count: 2 },
  { key: "Crypto", emoji: "🌱", count: 2 },
  { key: "Legal", emoji: "📄", count: 1 },
  { key: "Banking", emoji: "🏦", count: 2 },
  { key: "Insurance", emoji: "🛡", count: 1 },
  { key: "Instructions", emoji: "💌", count: 2 },
  { key: "API Keys", emoji: "🔑", count: 2 },
];

const vaultItems = [
  { id: 1, emoji: "🔐", category: "Credentials" as Category, title: "Coinbase Exchange", detail: "john.adeyemi@gmail.com", beneficiary: "Sarah (Wife)", encrypted: true, date: "Mar 18, 2026" },
  { id: 2, emoji: "🌱", category: "Crypto" as Category, title: "Ledger Nano Seed Phrase", detail: "24-word recovery phrase", beneficiary: "James (Son)", encrypted: true, date: "Mar 15, 2026" },
  { id: 3, emoji: "📄", category: "Legal" as Category, title: "Last Will & Testament", detail: "PDF Document · 2.4 MB", beneficiary: "All", encrypted: true, date: "Feb 22, 2026" },
  { id: 4, emoji: "🏦", category: "Banking" as Category, title: "GTBank Account", detail: "Account: 012XXXXXX", beneficiary: "Sarah (Wife)", encrypted: true, date: "Feb 14, 2026" },
  { id: 5, emoji: "🏦", category: "Banking" as Category, title: "Zenith Bank Investment", detail: "Investment portfolio", beneficiary: "Sarah (Wife)", encrypted: true, date: "Jan 30, 2026" },
  { id: 6, emoji: "🛡", category: "Insurance" as Category, title: "Life Insurance Policy", detail: "Policy #LI-2024-789", beneficiary: "All", encrypted: true, date: "Jan 20, 2026" },
  { id: 7, emoji: "💌", category: "Instructions" as Category, title: "Letter to My Children", detail: "Personal message", beneficiary: "James (Son)", encrypted: true, date: "Dec 12, 2025" },
  { id: 8, emoji: "🔑", category: "API Keys" as Category, title: "AWS API Credentials", detail: "Production access keys", beneficiary: "Business Partner", encrypted: true, date: "Dec 5, 2025" },
  { id: 9, emoji: "₿", category: "Crypto" as Category, title: "Bitcoin Cold Wallet", detail: "Electrum wallet backup", beneficiary: "James (Son)", encrypted: true, date: "Nov 28, 2025" },
  { id: 10, emoji: "🔐", category: "Credentials" as Category, title: "Gmail Recovery Codes", detail: "Backup recovery codes", beneficiary: "Sarah (Wife)", encrypted: true, date: "Nov 10, 2025" },
  { id: 11, emoji: "📋", category: "Instructions" as Category, title: "Business Handover Plan", detail: "Step-by-step instructions", beneficiary: "Business Partner", encrypted: true, date: "Oct 22, 2025" },
  { id: 12, emoji: "🔑", category: "API Keys" as Category, title: "Shopify Store Keys", detail: "Admin + API access", beneficiary: "Business Partner", encrypted: true, date: "Oct 9, 2025" },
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
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");

  const filtered = vaultItems.filter((item) => {
    const matchCat = activeCategory === "All" || item.category === activeCategory;
    const matchSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase()) ||
      item.detail.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-[#8fa3be] text-sm">{vaultItems.length} items · All encrypted with AES-256</p>
        </div>
        <button
          onClick={() => navigate("/app/vault/new")}
          className="flex items-center gap-2 bg-[#3cbfb0] hover:bg-[#5dd5c7] text-white px-5 py-2.5 rounded-xl text-sm font-semibold border-none cursor-pointer transition-colors shadow-lg shadow-[#3cbfb0]/20 self-start sm:self-auto"
        >
          <Plus size={16} />
          Add Vault Item
        </button>
      </div>

      {/* Category tiles */}
      <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
        {categories.map(({ key, emoji, count }) => (
          <button
            key={key}
            onClick={() => setActiveCategory(key)}
            className={`flex flex-col items-center gap-1 p-3 rounded-xl border-none cursor-pointer transition-all text-center ${
              activeCategory === key
                ? "bg-[#3cbfb0]/15 border border-[#3cbfb0]/40 shadow-lg shadow-[#3cbfb0]/10"
                : "bg-[#0d1b3e] border border-white/8 hover:bg-white/5"
            }`}
          >
            <span className="text-xl">{emoji}</span>
            <span className={`text-[10px] font-semibold leading-tight ${activeCategory === key ? "text-[#3cbfb0]" : "text-[#8fa3be]"}`}>
              {key === "API Keys" ? "API Keys" : key}
            </span>
            <span className={`text-[10px] font-bold ${activeCategory === key ? "text-white" : "text-[#8fa3be]"}`}>{count}</span>
          </button>
        ))}
      </div>

      {/* Search + view toggle */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8fa3be]" />
          <input
            type="text"
            placeholder="Search by title, category, or detail..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#0d1b3e] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white placeholder-[#8fa3be] text-sm focus:outline-none focus:border-[#3cbfb0] transition-colors"
          />
        </div>
        <div className="flex items-center bg-[#0d1b3e] border border-white/10 rounded-xl p-1 gap-0.5">
          <button
            onClick={() => setViewMode("list")}
            className={`p-2 rounded-lg border-none cursor-pointer transition-colors ${viewMode === "list" ? "bg-[#3cbfb0]/20 text-[#3cbfb0]" : "text-[#8fa3be] hover:text-white"}`}
          >
            <List size={16} />
          </button>
          <button
            onClick={() => setViewMode("grid")}
            className={`p-2 rounded-lg border-none cursor-pointer transition-colors ${viewMode === "grid" ? "bg-[#3cbfb0]/20 text-[#3cbfb0]" : "text-[#8fa3be] hover:text-white"}`}
          >
            <Grid3X3 size={16} />
          </button>
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between">
        <p className="text-[#8fa3be] text-sm">
          Showing <span className="text-white font-semibold">{filtered.length}</span> items
          {activeCategory !== "All" && <span> in <span className="text-[#3cbfb0] font-semibold">{activeCategory}</span></span>}
        </p>
      </div>

      {/* Items */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center bg-[#0d1b3e] border border-white/8 rounded-2xl">
          <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-4">
            <Lock size={28} className="text-[#8fa3be]" />
          </div>
          <p className="text-white font-semibold mb-1">No items found</p>
          <p className="text-[#8fa3be] text-sm">Try a different search or category</p>
        </div>
      ) : viewMode === "list" ? (
        /* List view */
        <div className="bg-[#0d1b3e] border border-white/8 rounded-2xl overflow-hidden">
          {/* Table header */}
          <div className="hidden md:grid grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 px-6 py-3 border-b border-white/8 bg-white/2">
            {["Item", "Category", "Beneficiary", "Added", ""].map((h) => (
              <span key={h} className="text-[#8fa3be] text-xs font-semibold uppercase tracking-wider">{h}</span>
            ))}
          </div>
          <div className="divide-y divide-white/5">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 px-6 py-4 cursor-pointer hover:bg-white/4 transition-colors group md:grid md:grid-cols-[2fr_1fr_1fr_1fr_auto]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`w-10 h-10 rounded-xl ${categoryColors[item.category]} flex items-center justify-center text-xl flex-shrink-0`}>
                    {item.emoji}
                  </div>
                  <div className="min-w-0">
                    <p className="text-white text-sm font-semibold truncate">{item.title}</p>
                    <p className="text-[#8fa3be] text-xs truncate">{item.detail}</p>
                  </div>
                </div>
                <div className="hidden md:flex items-center">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-lg ${categoryColors[item.category]}`}>
                    {item.category}
                  </span>
                </div>
                <div className="hidden md:block">
                  <p className="text-[#d0d8e4] text-sm">→ {item.beneficiary}</p>
                </div>
                <div className="hidden md:block">
                  <p className="text-[#8fa3be] text-sm">{item.date}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0 ml-auto md:ml-0">
                  <div className="flex items-center gap-1 bg-[#3cbfb0]/10 rounded-full px-2 py-0.5">
                    <Lock size={9} className="text-[#3cbfb0]" />
                    <span className="text-[#3cbfb0] text-[10px] hidden sm:block">Encrypted</span>
                  </div>
                  <ChevronRight size={15} className="text-[#8fa3be] group-hover:text-white transition-colors" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Grid view */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="bg-[#0d1b3e] border border-white/8 rounded-2xl p-5 cursor-pointer hover:border-[#3cbfb0]/30 hover:bg-white/3 transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl ${categoryColors[item.category]} flex items-center justify-center text-2xl`}>
                  {item.emoji}
                </div>
                <div className="flex items-center gap-1 bg-[#3cbfb0]/10 rounded-full px-2 py-1">
                  <Lock size={9} className="text-[#3cbfb0]" />
                  <span className="text-[#3cbfb0] text-[9px] font-semibold">ENC</span>
                </div>
              </div>
              <p className="text-white text-sm font-semibold mb-1 truncate">{item.title}</p>
              <p className="text-[#8fa3be] text-xs truncate mb-3">{item.detail}</p>
              <div className="flex items-center justify-between">
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-md ${categoryColors[item.category]}`}>
                  {item.category}
                </span>
                <span className="text-[#8fa3be] text-[10px]">{item.date}</span>
              </div>
              <p className="text-[#8fa3be] text-xs mt-2">→ {item.beneficiary}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
