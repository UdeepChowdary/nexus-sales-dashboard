import { ArrowUp, ArrowDown } from 'lucide-react';
import { Order } from '../types';
import { cn, formatCurrency } from '../lib/utils';

interface OrdersTableProps {
  filteredOrders: Order[];
  sortConfig: { key: keyof Order; direction: 'asc' | 'desc' } | null;
  handleSort: (key: keyof Order) => void;
}

export default function OrdersTable({
  filteredOrders,
  sortConfig,
  handleSort,
}: OrdersTableProps) {
  return (
    <div role="table" aria-label="Transactions Ledger" className="flex-1 flex flex-col overflow-hidden bg-white">
      {/* Custom Table Header */}
      <div role="row" className="grid grid-cols-[80px_1fr_120px_140px_160px] bg-[#F0EFEC] border-b border-[#141414] px-6 py-3 shrink-0">
        {[
          { label: 'Order', key: 'orderNumber' as const },
          { label: 'Product Name', key: 'product' as const },
          { label: 'Date', key: 'date' as const },
          { label: 'Amount', key: 'price' as const },
          { label: 'Source', key: 'paymentMethod' as const },
        ].map((h, i) => {
          const isSorted = sortConfig?.key === h.key;
          const direction = sortConfig?.direction;
          return (
            <button
              key={h.label}
              onClick={() => handleSort(h.key)}
              role="columnheader"
              aria-sort={isSorted ? (direction === 'asc' ? 'ascending' : 'descending') : 'none'}
              className={cn(
                "font-serif italic text-[11px] uppercase opacity-50 hover:opacity-100 transition-opacity flex items-center gap-1 cursor-pointer outline-none select-none border-none bg-transparent",
                i >= 3 ? "justify-end text-right" : "justify-start text-left"
              )}
            >
              <span>{h.label}</span>
              {isSorted && (
                direction === 'asc' 
                  ? <ArrowUp className="w-3.5 h-3.5 text-[#141414]" /> 
                  : <ArrowDown className="w-3.5 h-3.5 text-[#141414]" />
              )}
            </button>
          );
        })}
      </div>
      
      {/* Table Body */}
      <div role="rowgroup" className="flex-1 overflow-y-auto">
        {filteredOrders.length > 0 ? (
          filteredOrders.map((order, idx) => (
            <div 
              key={`${order.orderNumber}-${idx}`}
              role="row"
              className="grid grid-cols-[80px_1fr_120px_140px_160px] border-b border-[#E4E3E0] px-6 py-4 hover:bg-[#141414] hover:text-white group transition-colors cursor-pointer"
            >
              <span role="cell" className="font-mono text-[12px] opacity-60">#{order.orderNumber.split('-')[1]}</span>
              <span role="cell" className="font-bold text-[14px] uppercase tracking-tight truncate pr-4">{order.product}</span>
              <span role="cell" className="text-[11px] font-bold font-mono uppercase">{order.date.replace(/-/g, '.')}</span>
              <span role="cell" className="text-right font-mono text-[13px] font-bold">{formatCurrency(order.price)}</span>
              <div role="cell" className="text-right text-[10px] font-black uppercase tracking-widest flex items-center justify-end gap-2">
                 <span className={cn(
                   "w-2 h-2",
                   order.paymentMethod === 'Credit Card' ? "bg-indigo-500" :
                   order.paymentMethod === 'eWallet' ? "bg-emerald-500" :
                   order.paymentMethod === 'Debit Card' ? "bg-rose-500" :
                   "bg-slate-400"
                 )} />
                 {order.paymentMethod}
              </div>
            </div>
          ))
        ) : (
          <div role="row" className="p-12 text-center text-[12px] font-bold uppercase opacity-30 tracking-widest">
            <span role="cell">Zero results returned from data set.</span>
          </div>
        )}
      </div>
    </div>
  );
}
