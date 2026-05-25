import { useMemo, useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { orders } from './data';
import { Order } from './types';
import { cn, formatCurrency } from './lib/utils';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

// Modular Components
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ControlsBar from './components/ControlsBar';
import KPIGrid from './components/KPIGrid';
import OrdersTable from './components/OrdersTable';
import AISalesDiagnostic from './components/AISalesDiagnostic';

interface RechartsLegendPayload {
  value: string;
  color: string;
}

// --- Main App ---


export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [paymentFilter, setPaymentFilter] = useState('All');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [sortConfig, setSortConfig] = useState<{ key: keyof Order; direction: 'asc' | 'desc' } | null>(null);
  const [view, setView] = useState<'dashboard' | 'table'>('dashboard');
  const hasLoaded = useRef(false);

  const filteredOrders = useMemo(() => {
    let result = [...orders];

    if (searchTerm) {
      result = result.filter(o => 
        o.product.toLowerCase().includes(searchTerm.toLowerCase()) || 
        o.orderNumber.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (paymentFilter !== 'All') {
      result = result.filter(o => o.paymentMethod === paymentFilter);
    }

    if (startDate) {
      result = result.filter(o => o.date >= startDate);
    }

    if (endDate) {
      result = result.filter(o => o.date <= endDate);
    }

    if (sortConfig) {
      result.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
        if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [searchTerm, paymentFilter, startDate, endDate, sortConfig]);

  const stats = useMemo(() => {
    const total = filteredOrders.reduce((sum, o) => sum + o.price, 0);
    const avg = total / filteredOrders.length || 0;
    
    const products: Record<string, number> = {};
    filteredOrders.forEach(o => {
      products[o.product] = (products[o.product] || 0) + 1;
    });
    const topProduct = Object.entries(products).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';

    // Calculate dynamic performance rate comparing current selection to total dataset average
    const baseAvgPrice = orders.reduce((sum, o) => sum + o.price, 0) / orders.length || 0;
    const benchmark = baseAvgPrice * filteredOrders.length;
    const performancePercent = benchmark > 0 ? ((total - benchmark) / benchmark) * 100 : 0;

    return {
      totalRevenue: total,
      totalOrders: filteredOrders.length,
      averageOrderValue: avg,
      popularProduct: topProduct,
      performancePercent,
    };
  }, [filteredOrders]);

  // Chart Data Preparation
  const areaChartData = useMemo(() => {
    const daily: Record<string, number> = {};
    const baseOrders = orders; // Use all orders for the trend line to show context, or filtered? Let's use filtered for responsiveness.
    filteredOrders.forEach(o => {
      daily[o.date] = (daily[o.date] || 0) + o.price;
    });
    return Object.entries(daily)
      .map(([date, amount]) => ({ date, amount }))
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [filteredOrders]);

  const pieChartData = useMemo(() => {
    const methods: Record<string, number> = {};
    filteredOrders.forEach(o => {
      methods[o.paymentMethod] = (methods[o.paymentMethod] || 0) + 1;
    });
    return Object.entries(methods).map(([name, value]) => ({ name, value }));
  }, [filteredOrders]);

  const barChartData = useMemo(() => {
    const products: Record<string, number> = {};
    filteredOrders.forEach(o => {
      products[o.product] = (products[o.product] || 0) + o.price;
    });
    return Object.entries(products)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);
  }, [filteredOrders]);

  const handleSort = (key: keyof Order) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig?.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const [aiReport, setAiReport] = useState<string>('');
  const [aiLoading, setAiLoading] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string>('');

  const generateAiReport = async () => {
    setAiLoading(true);
    setAiError('');
    try {
      const promptText = `You are an expert sales analyst. Review the following summary of current sales operations and provide a brief (2-3 sentences), hyper-focused, strategic brutalist-style insight.
Metrics Summary:
- Total Revenue: ${formatCurrency(stats.totalRevenue)}
- Total Orders: ${stats.totalOrders}
- Average Order Value: ${formatCurrency(stats.averageOrderValue)}
- Top Selling Product: ${stats.popularProduct}
- Active Filters - Payment Method: ${paymentFilter}, Search Query: "${searchTerm || 'None'}", Date Range: ${startDate || 'Start'} to ${endDate || 'End'}.

Instructions:
1. Speak in a concise, high-impact, brutalist/industrial dashboard style (lowercase or sharp uppercase terms when appropriate).
2. Avoid generic boilerplate ("Here is your insight...", "Based on the data...").
3. Call out one specific action or observation based on these numbers (e.g. AOV performance, payment source concentration, or inventory velocity).
4. Be brief. Keep it under 60 words total.`;

      const res = await fetch('/api/diagnose', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: promptText }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP ${res.status}`);
      }

      const data = await res.json();
      if (data && data.text) {
        setAiReport(data.text.trim());
      } else {
        setAiError('Empty response returned.');
      }
    } catch (err: any) {
      console.error(err);
      setAiError(err?.message || 'Error communicating with Gemini.');
    } finally {
      setAiLoading(false);
    }
  };

  useEffect(() => {
    if (!hasLoaded.current) {
      hasLoaded.current = true;
      generateAiReport();
    }
  }, []);

  const COLORS = ['#141414', '#4B4B4B', '#969696', '#CCCCCC'];

  return (
    <div className="flex flex-col min-h-screen md:h-screen bg-[#E4E3E0] text-[#141414] font-sans overflow-y-auto md:overflow-hidden border-8 border-[#141414]">
      {/* Top Header */}
      <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar view={view} setView={setView} />

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col overflow-hidden">
          {/* Controls Bar */}
          <ControlsBar
            startDate={startDate}
            setStartDate={setStartDate}
            endDate={endDate}
            setEndDate={setEndDate}
            paymentFilter={paymentFilter}
            setPaymentFilter={setPaymentFilter}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            filteredCount={filteredOrders.length}
          />

          <AnimatePresence mode="wait">
            {view === 'dashboard' ? (
              <motion.div 
                key="dashboard"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 overflow-y-auto"
              >
                {/* KPI Grid */}
                <KPIGrid stats={stats} />

                {/* Main Visuals Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="border-r border-b border-[#141414] p-8 bg-white h-[400px]">
                    <div className="flex items-center gap-2 mb-8">
                       <span className="w-2 h-2 bg-[#141414]"></span>
                       <h3 className="text-[11px] font-bold uppercase tracking-[0.2em]">Live_Revenue_Stream</h3>
                    </div>
                    <div className="h-[280px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={areaChartData}>
                          <CartesianGrid strokeDasharray="0" vertical={true} horizontal={true} stroke="#E4E3E0" />
                          <XAxis 
                            dataKey="date" 
                            axisLine={{ stroke: '#141414' }} 
                            tickLine={false} 
                            tick={{ fontSize: 10, fill: '#141414', fontFamily: 'monospace' }}
                            tickFormatter={(str) => str.split('-').slice(1).join('/')}
                          />
                          <YAxis 
                            axisLine={{ stroke: '#141414' }} 
                            tickLine={false} 
                            tick={{ fontSize: 10, fill: '#141414', fontFamily: 'monospace' }}
                            tickFormatter={(val) => `$${val}`}
                          />
                          <Tooltip 
                            contentStyle={{ backgroundColor: '#141414', border: 'none', borderRadius: '0', color: '#fff' }}
                            itemStyle={{ color: '#fff', fontSize: '12px' }}
                            labelStyle={{ color: '#969696', fontSize: '10px', marginBottom: '4px' }}
                          />
                          <Area type="stepAfter" dataKey="amount" stroke="#141414" strokeWidth={2} fill="#F0EFEC" fillOpacity={1} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="border-b border-[#141414] p-8 bg-[#F0EFEC] h-[400px]">
                    <div className="flex items-center gap-2 mb-8">
                       <span className="w-2 h-2 bg-[#141414]"></span>
                       <h3 className="text-[11px] font-bold uppercase tracking-[0.2em]">Payment_Analysis</h3>
                    </div>
                    <div className="h-[280px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={pieChartData}
                            cx="50%"
                            cy="50%"
                            innerRadius={70}
                            outerRadius={90}
                            paddingAngle={0}
                            dataKey="value"
                            stroke="#141414"
                            strokeWidth={1}
                          >
                            {pieChartData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip />
                           <Legend 
                            verticalAlign="bottom" 
                            height={36} 
                            content={({ payload }) => (
                              <div className="flex justify-center gap-4 mt-4">
                                {(payload as RechartsLegendPayload[] | undefined)?.map((entry, index) => (
                                  <div key={index} className="flex items-center gap-2">
                                    <div className="w-2 h-2" style={{ backgroundColor: entry.color }} />
                                    <span className="text-[10px] font-bold uppercase opacity-60">{entry.value}</span>
                                  </div>
                                ))}
                              </div>
                            )}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2">
                   <div className="border-r border-[#141414] p-8 bg-white h-[400px]">
                    <div className="flex items-center gap-2 mb-8">
                       <span className="w-2 h-2 bg-[#141414]"></span>
                       <h3 className="text-[11px] font-bold uppercase tracking-[0.2em]">Product_Efficiency_Matrix</h3>
                    </div>
                    <div className="h-[280px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={barChartData} layout="vertical" margin={{ left: 20 }}>
                          <XAxis type="number" hide />
                          <YAxis 
                            dataKey="name" 
                            type="category" 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fontSize: 10, fill: '#141414', fontWeight: 'bold' }}
                            width={160}
                          />
                          <Tooltip cursor={{fill: '#F5F5F3'}} />
                          <Bar dataKey="value" fill="#141414" radius={0} barSize={12} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <AISalesDiagnostic
                    aiLoading={aiLoading}
                    aiError={aiError}
                    aiReport={aiReport}
                    generateAiReport={generateAiReport}
                  />
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="table"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex flex-col overflow-hidden bg-white"
              >
                <OrdersTable
                  filteredOrders={filteredOrders}
                  sortConfig={sortConfig}
                  handleSort={handleSort}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footer Bar */}
          <footer className="h-10 border-t border-[#141414] bg-[#F0EFEC] flex items-center px-6 justify-between font-mono text-[10px] uppercase shrink-0">
            <div className="flex gap-8">
              <span>Security: <span className="font-bold">L4-ENCRYPTED</span></span>
              <span>Workspace: <span className="font-bold">MAIN_NODE</span></span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <span>Live Feed Active</span>
              </div>
              <span className="opacity-40">Nexus Build // 2026.05</span>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
