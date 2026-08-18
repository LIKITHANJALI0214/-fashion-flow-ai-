import React from 'react';
import {
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import {
  BarChart3,
  TrendingUp,
  AlertOctagon,
  Sparkles,
  Users,
  CheckCircle2,
  Clock,
  Layers,
  ArrowRight
} from 'lucide-react';
import { useWarehouse } from '../../context/WarehouseContext';

export const AnalyticsView: React.FC = () => {
  const { metrics, recommendations, executeRecommendation } = useWarehouse();

  // Hourly operations throughput data
  const hourlyThroughputData = [
    { hour: '06:00', received: 18, picked: 12, dispatched: 8 },
    { hour: '07:00', received: 24, picked: 20, dispatched: 16 },
    { hour: '08:00', received: 38, picked: 28, dispatched: 22 },
    { hour: '09:00', received: 42, picked: 32, dispatched: 26 },
    { hour: '10:00', received: 34, picked: 30, dispatched: 28 },
    { hour: '11:00', received: 29, picked: 26, dispatched: 24 },
  ];

  // Garment Category Demand
  const categoryDemandData = [
    { name: 'T-Shirts', orders: 68, units: 142, fill: '#1E293B' },
    { name: 'Jeans & Denim', orders: 34, units: 48, fill: '#334155' },
    { name: 'Hoodies', orders: 28, units: 36, fill: '#475569' },
    { name: 'Poplin Shirts', orders: 22, units: 30, fill: '#64748B' },
    { name: 'Summer Dresses', orders: 16, units: 20, fill: '#94A3B8' },
  ];

  // Fashion Size Demand Distribution
  const sizeDistributionData = [
    { size: 'XS', share: 8 },
    { size: 'S', share: 22 },
    { size: 'M', share: 44 }, // Peak fashion size demand
    { size: 'L', share: 18 },
    { size: 'XL', share: 8 },
  ];

  // Delay Breakdown for Bottleneck Detection
  const bottleneckData = [
    { name: 'Zone B Picking Backlog', value: metrics.bottlenecks.picking, color: '#D97706' },
    { name: 'Packing Station Queue', value: metrics.bottlenecks.packing, color: '#475569' },
    { name: 'Inventory Replenish Shortage', value: metrics.bottlenecks.inventory, color: '#DC2626' },
    { name: 'Dispatch Carrier Wait', value: metrics.bottlenecks.dispatch, color: '#059669' },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 tracking-tight">Warehouse Analytics & Bottleneck Telemetry</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Throughput velocity, garment size/color demand analytics, and floor delay diagnostics.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold px-2.5 py-1 bg-slate-100 text-slate-700 rounded border border-slate-200">
            Telemetry Range: Shift 01 (Live)
          </span>
        </div>
      </div>

      {/* BOTTLENECK DETECTION (Major Brief Requirement!) */}
      <div className="bg-white p-5 rounded-xl border border-amber-200/90 shadow-xs">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <AlertOctagon className="w-5 h-5 text-amber-600" />
            <div>
              <h3 className="text-sm font-bold text-slate-900">Autonomous Bottleneck Detection</h3>
              <p className="text-xs text-slate-500">Live floor delay distribution across fulfillment stages</p>
            </div>
          </div>

          <span className="text-xs font-bold text-amber-800 bg-amber-100 px-2.5 py-1 rounded">
            Primary Constraint: Zone B Picking ({metrics.bottlenecks.picking}%)
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 my-4 items-center">
          {/* Pie Visualizer */}
          <div className="lg:col-span-4 h-56 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={bottleneckData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {bottleneckData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Breakdown Bars & Details */}
          <div className="lg:col-span-8 space-y-3">
            {bottleneckData.map(item => (
              <div key={item.name} className="text-xs">
                <div className="flex justify-between font-semibold mb-1">
                  <span className="text-slate-700">{item.name}</span>
                  <span className="font-mono-code text-slate-900">{item.value}% of delay time</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${item.value}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic AI Recommendation Action Box */}
        <div className="p-4 bg-amber-50 rounded-lg border border-amber-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-amber-950">
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span>Smart Recommendation: Reallocate 2 Pickers to Zone B</span>
            </div>
            <p className="text-slate-700 leading-snug">
              Moving David Kim & Maya Lin from Zone C will balance picking velocity and eliminate 35 mins of queue backlog.
            </p>
          </div>

          <button
            onClick={() => {
              const rec = recommendations.find(r => r.actionType === 'reallocate_workers');
              if (rec) executeRecommendation(rec.id);
            }}
            className="px-4 py-2 bg-amber-700 hover:bg-amber-800 text-white rounded-md font-semibold shrink-0 cursor-pointer shadow-xs"
          >
            Apply Reallocation Now
          </button>
        </div>
      </div>

      {/* Hourly Throughput & Category Demand Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Hourly Velocity Chart */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Fulfillment Velocity (Hourly Units)
              </h3>
              <p className="text-[11px] text-slate-500">Orders Received vs Picked vs Dispatched</p>
            </div>
          </div>

          <div className="h-64 text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={hourlyThroughputData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="hour" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="received" stroke="#1E293B" fill="#1E293B" fillOpacity={0.15} name="Received" />
                <Area type="monotone" dataKey="picked" stroke="#D97706" fill="#D97706" fillOpacity={0.15} name="Picked" />
                <Area type="monotone" dataKey="dispatched" stroke="#059669" fill="#059669" fillOpacity={0.15} name="Dispatched" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Garment Category Demand */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Garment Category Demand Volume
              </h3>
              <p className="text-[11px] text-slate-500">Units requested across active orders</p>
            </div>
          </div>

          <div className="h-64 text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryDemandData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Bar dataKey="units" fill="#1E293B" radius={[4, 4, 0, 0]} name="Units Demand" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Fashion Size Demand Heatmap & Heuristics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
            Fashion Size Demand Curve
          </h3>
          <p className="text-[11px] text-slate-500 mb-4">
            Medium (M) represents 44% of order volume, driving higher inventory safety thresholds.
          </p>

          <div className="space-y-2.5">
            {sizeDistributionData.map(item => (
              <div key={item.size} className="text-xs">
                <div className="flex justify-between font-semibold mb-1">
                  <span className="font-mono-code text-slate-800">Size {item.size}</span>
                  <span className="font-mono-code text-slate-600">{item.share}%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${item.size === 'M' ? 'bg-amber-500' : 'bg-slate-700'}`}
                    style={{ width: `${item.share * 2}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
              Executive Fulfillment Summary
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-3 text-center">
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <div className="text-[10px] font-bold text-slate-400 uppercase">Avg Pick Time</div>
                <div className="text-lg font-bold text-slate-900 font-mono-code mt-0.5">14.2 min</div>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <div className="text-[10px] font-bold text-slate-400 uppercase">Pack Station Cycle</div>
                <div className="text-lg font-bold text-slate-900 font-mono-code mt-0.5">74 sec</div>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <div className="text-[10px] font-bold text-slate-400 uppercase">SLA Success Rate</div>
                <div className="text-lg font-bold text-emerald-700 font-mono-code mt-0.5">98.4%</div>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <div className="text-[10px] font-bold text-slate-400 uppercase">Travel Saved</div>
                <div className="text-lg font-bold text-emerald-700 font-mono-code mt-0.5">3.8 km</div>
              </div>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Automated wave batching and serpentine route calculations have decreased daily picker travel distance by 35% across Zones A, B, and C.
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between">
            <span>Generated from WMS Telemetry Stream</span>
            <span className="font-semibold text-slate-800 font-mono-code">Export: CSV / PDF</span>
          </div>
        </div>
      </div>
    </div>
  );
};
