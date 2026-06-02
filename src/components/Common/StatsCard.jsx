export default function StatsCard({ label, value }) {
  return (
    <div className="rounded-[8px] border border-brand-line bg-white px-5 py-4">
      <div className="text-[12px] font-bold uppercase tracking-[0.02em] text-brand-muted">{label}</div>
      <div className="mt-2 text-[26px] font-bold text-[#111]">{value}</div>
    </div>
  );
}
