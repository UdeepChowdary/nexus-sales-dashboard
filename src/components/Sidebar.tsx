import { LayoutDashboard, Table as TableIcon } from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  view: 'dashboard' | 'table';
  setView: (view: 'dashboard' | 'table') => void;
}

export default function Sidebar({ view, setView }: SidebarProps) {
  return (
    <aside className="w-16 border-r border-[#141414] flex flex-col items-center py-6 gap-8 bg-[#F0EFEC] shrink-0">
      <button 
        onClick={() => setView('dashboard')}
        aria-label="Dashboard View"
        title="Dashboard View"
        className={cn(
          "w-10 h-10 border border-[#141414] flex items-center justify-center transition-colors cursor-pointer outline-none",
          view === 'dashboard' ? "bg-[#141414] text-white" : "bg-white hover:bg-[#141414] hover:text-white"
        )}
      >
        <LayoutDashboard className="w-5 h-5" />
      </button>
      <button 
        onClick={() => setView('table')}
        aria-label="Transaction Table"
        title="Transaction Table"
        className={cn(
          "w-10 h-10 border border-[#141414] flex items-center justify-center transition-colors cursor-pointer outline-none",
          view === 'table' ? "bg-[#141414] text-white" : "bg-white hover:bg-[#141414] hover:text-white"
        )}
      >
        <TableIcon className="w-5 h-5" />
      </button>
      <div className="mt-auto mb-4 w-10 h-10 flex items-center justify-center opacity-30 font-mono text-xs">?</div>
    </aside>
  );
}
