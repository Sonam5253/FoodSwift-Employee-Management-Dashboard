import StatsCard from '../../components/Common/StatsCard.jsx';
import { useEmployeeContext } from '../../context/EmployeeContext.jsx';

export default function GrublockPage() {
  const { stats } = useEmployeeContext();
  return (
    <div className="page-pad">
      <h1 className="mb-7 text-[28px] font-bold tracking-[-0.01em] text-[#111]">Grublock</h1>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        <StatsCard label="Connected Boxes" value={stats.connectedBoxes} />
        <StatsCard label="Disconnected Boxes" value={stats.disconnectedBoxes} />
        <StatsCard label="Managers" value={stats.managers} />
      </div>
    </div>
  );
}
