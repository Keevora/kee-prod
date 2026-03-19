const stats = [
  { value: "50,000+", label: "Families Protected" },
  { value: "99.99%", label: "Uptime Guarantee" },
  { value: "256-bit", label: "AES Encryption" },
  { value: "150+", label: "Countries Served" },
  { value: "$0", label: "Cost to Start" },
];

export function TrustBar() {
  return (
    <section className="bg-white py-12 border-b border-[#d0d8e4]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-[#8fa3be] text-sm font-medium uppercase tracking-widest mb-8">
          Trusted by families, professionals, and estate planners worldwide
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-[#1a3a6b] font-bold text-2xl md:text-3xl">{stat.value}</p>
              <p className="text-[#8fa3be] text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
