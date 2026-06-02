import StatsCard from '../../components/Common/StatsCard.jsx';

export default function RestaurantsPage() {
  return (
    <div className="page-pad">
      <h1 className="mb-7 text-[28px] font-bold tracking-[-0.01em] text-[#111]">Restaurants</h1>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        <StatsCard label="Restaurant Count" value="24" />
        <StatsCard label="Recent Restaurants" value="6" />
        <StatsCard label="Active Partners" value="18" />
      </div>
    </div>
  );
}
