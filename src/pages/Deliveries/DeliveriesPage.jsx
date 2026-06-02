import StatsCard from '../../components/Common/StatsCard.jsx';

export default function DeliveriesPage() {
  return (
    <div className="page-pad">
      <h1 className="mb-7 text-[28px] font-bold tracking-[-0.01em] text-[#111]">Deliveries</h1>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        <StatsCard label="Delivery Statistics" value="1,240" />
        <StatsCard label="Today" value="86" />
        <StatsCard label="Completed" value="1,102" />
      </div>
    </div>
  );
}
