import { formatCurrency } from '../lib/utils';

interface KPIGridProps {
  stats: {
    totalRevenue: number;
    totalOrders: number;
    averageOrderValue: number;
    popularProduct: string;
    performancePercent: number;
  };
}

export default function KPIGrid({ stats }: KPIGridProps) {
  const isPositive = stats.performancePercent >= 0;
  const absPercent = Math.abs(stats.performancePercent).toFixed(1);
  
  // Dynamic Transaction Density status
  let statusText = 'Status: Stable Operations';
  if (stats.totalOrders > 80) {
    statusText = 'Status: High Density';
  } else if (stats.totalOrders > 30) {
    statusText = 'Status: Moderate Density';
  } else if (stats.totalOrders > 0) {
    statusText = 'Status: Stable Operations';
  } else {
    statusText = 'Status: Zero Records';
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 border-b border-[#141414] bg-white">
      <div className="border-r border-b md:border-b-0 border-[#141414] p-6 flex flex-col justify-between">
        <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">Total Revenue</span>
        <span className="text-3xl font-mono tracking-tighter font-bold">{formatCurrency(stats.totalRevenue)}</span>
        <div className={`flex items-center text-[10px] font-bold ${isPositive ? 'text-emerald-600' : 'text-rose-600'}`}>
          <span className="mr-1">{isPositive ? '▲' : '▼'}</span> {absPercent}% PERFORMANCE
        </div>
      </div>
      <div className="border-b md:border-r md:border-b-0 border-[#141414] p-6 flex flex-col justify-between bg-[#F5F5F3]">
        <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">Transaction Vol.</span>
        <span className="text-3xl font-mono tracking-tighter font-bold">{stats.totalOrders}</span>
        <div className="flex items-center text-[10px] text-emerald-600 font-bold uppercase">
          {statusText}
        </div>
      </div>
      <div className="border-r border-[#141414] p-6 flex flex-col justify-between bg-white">
        <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">Avg. Unit Value</span>
        <span className="text-3xl font-mono tracking-tighter font-bold">{formatCurrency(stats.averageOrderValue)}</span>
        <div className="flex items-center text-[10px] opacity-40 font-bold uppercase">Stable Operations</div>
      </div>
      <div className="p-6 flex flex-col justify-between bg-[#F5F5F3]">
        <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">Inventory Velocity</span>
        <span className="text-lg font-bold uppercase truncate leading-tight mt-1">{stats.popularProduct}</span>
        <div className="w-full bg-[#E4E3E0] h-1.5 mt-4 border border-[#141414]">
          <div className="bg-[#141414] h-full w-[82%]"></div>
        </div>
      </div>
    </div>
  );
}

