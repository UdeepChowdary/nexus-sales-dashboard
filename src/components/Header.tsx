interface HeaderProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

export default function Header({ searchTerm, setSearchTerm }: HeaderProps) {
  return (
    <header className="h-14 border-b border-[#141414] flex items-center justify-between px-6 bg-white shrink-0">
      <div className="flex items-center gap-3">
        <div className="w-6 h-6 bg-[#141414]"></div>
        <span className="font-bold tracking-tighter text-xl uppercase">Nexus.OS</span>
        <span className="ml-4 text-[11px] px-2 py-0.5 border border-[#141414] font-mono">v1.2.0-STABLE</span>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex items-center border border-[#141414] px-3 py-1 bg-[#F5F5F3]">
          <span className="text-[10px] opacity-50 mr-2 font-bold uppercase tracking-tight">SEARCH_DB:</span>
          <input 
            type="text" 
            placeholder="Query orders..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-transparent text-[12px] outline-none w-48 font-mono"
          />
        </div>
        <div className="flex gap-4 items-center text-[12px] font-bold uppercase tracking-tighter">
          <span>Status: <span className="text-emerald-600">Syncing...</span></span>
          <div className="w-8 h-8 rounded-full bg-[#141414] border-2 border-white"></div>
        </div>
      </div>
    </header>
  );
}
