interface ControlsBarProps {
  startDate: string;
  setStartDate: (date: string) => void;
  endDate: string;
  setEndDate: (date: string) => void;
  paymentFilter: string;
  setPaymentFilter: (filter: string) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  filteredCount: number;
}

export default function ControlsBar({
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  paymentFilter,
  setPaymentFilter,
  searchTerm,
  setSearchTerm,
  filteredCount,
}: ControlsBarProps) {
  const isFiltered = searchTerm || paymentFilter !== 'All' || startDate || endDate;

  const handleReset = () => {
    setSearchTerm('');
    setPaymentFilter('All');
    setStartDate('');
    setEndDate('');
  };

  return (
    <div className="min-h-16 border-b border-[#141414] flex flex-wrap gap-4 items-center px-6 justify-between bg-white shrink-0 py-3 md:py-0">
      <div className="flex flex-wrap gap-3 items-center">
        <div className="flex items-center gap-1">
          <span className="text-[10px] font-bold opacity-50 uppercase mr-1">Date_Range:</span>
          <input 
            type="date" 
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="px-2 py-1 border border-[#141414] text-[11px] font-mono focus:bg-[#F5F5F3] outline-none"
          />
          <span className="text-xs opacity-50 font-bold px-1">→</span>
          <input 
            type="date" 
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="px-2 py-1 border border-[#141414] text-[11px] font-mono focus:bg-[#F5F5F3] outline-none"
          />
        </div>
        <div className="hidden sm:block h-4 w-px bg-[#141414] opacity-20 mx-2" />
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold opacity-50 uppercase">Filter:</span>
          <select 
            value={paymentFilter}
            onChange={(e) => setPaymentFilter(e.target.value)}
            className="px-3 py-1 border border-[#141414] text-[11px] font-bold uppercase outline-none bg-white cursor-pointer"
          >
            <option value="All">All Methods</option>
            <option value="Credit Card">Credit Card</option>
            <option value="Debit Card">Debit Card</option>
            <option value="eWallet">eWallet</option>
            <option value="Cash">Cash</option>
          </select>
        </div>
        {isFiltered && (
          <button 
            onClick={handleReset}
            className="px-3 py-1 border border-[#141414] bg-rose-100 text-rose-800 text-[11px] font-bold uppercase hover:bg-rose-200 transition-colors cursor-pointer"
          >
            Reset
          </button>
        )}
      </div>
      <div className="flex items-center gap-4 text-[11px] font-mono uppercase">
        <span className="opacity-50">Records: {filteredCount} Found</span>
        <span className="opacity-50">Lat: 0.04ms</span>
      </div>
    </div>
  );
}
