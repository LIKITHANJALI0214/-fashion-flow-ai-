import React, { useState } from 'react';
import {
  ShoppingBag,
  Clock,
  AlertTriangle,
  Send,
  Sparkles,
  ArrowUpRight,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  Users,
  Package,
  Layers,
  ArrowRight,
  Zap,
  Activity,
  AlertOctagon,
  RefreshCw,
  Compass,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { useWarehouse } from '../../context/WarehouseContext';

interface DashboardViewProps {
  setActiveTab: (tab: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ setActiveTab }) => {
  const {
    metrics,
    orders,
    recommendations,
    exceptions,
    executeRecommendation,
    dismissRecommendation,
    setSelectedOrderId,
    setSelectedProductId,
    simulateLiveOperations,
    batchAllocateAll
  } = useWarehouse();

  const [showDemoGuide, setShowDemoGuide] = useState(true);

  const pendingRecs = recommendations.filter(r => r.status === 'pending');
  const criticalOrders = orders.filter(o => o.priority === 'Critical');

  // Operations progress percentages
  const totalReceived = Math.max(1, metrics.todayOperations.ordersReceived);
  const pickedPct = Math.round((metrics.todayOperations.ordersPicked / totalReceived) * 100);
  const packedPct = Math.round((metrics.todayOperations.ordersPacked / totalReceived) * 100);
  const dispatchedPct = Math.round((metrics.todayOperations.ordersDispatched / totalReceived) * 100);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Interactive Hackathon Presentation Walkthrough Helper */}
      <div className="bg-slate-900 text-white rounded-xl border border-slate-800 shadow-sm overflow-hidden text-xs">
        <div className="p-3.5 px-5 flex items-center justify-between bg-slate-950/80 border-b border-slate-800/80">
          <div className="flex items-center gap-2.5">
            <div className="p-1 bg-amber-400 text-slate-950 rounded font-bold">
              <Compass className="w-3.5 h-3.5" />
            </div>
            <div>
              <span className="font-bold tracking-tight text-white">Live Presentation Scenario: The Smart Fulfillment Story</span>
              <span className="text-[11px] text-slate-400 ml-2 hidden sm:inline">Follow the 10-step problem → decision → resolution lifecycle</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowDemoGuide(!showDemoGuide)}
              className="text-slate-400 hover:text-white flex items-center gap-1 text-[11px] font-medium"
            >
              <span>{showDemoGuide ? 'Collapse Guide' : 'Expand Guide'}</span>
              {showDemoGuide ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {showDemoGuide && (
          <div className="p-4 bg-slate-900/90 grid grid-cols-1 md:grid-cols-5 gap-2.5">
            <div className="p-2.5 bg-slate-800/80 rounded-lg border border-slate-700/60 space-y-1">
              <div className="font-bold text-amber-300 flex items-center justify-between">
                <span>1. Influx Rush ⚡</span>
                <span className="text-[9px] bg-slate-700 px-1 rounded">Simulate</span>
              </div>
              <p className="text-[11px] text-slate-300">Click "Simulate Rush" to inject urgent fashion orders into queue.</p>
              <button
                onClick={simulateLiveOperations}
                className="mt-1 w-full py-1 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold rounded text-[10px] cursor-pointer"
              >
                Run Step 1 ⚡
              </button>
            </div>

            <div className="p-2.5 bg-slate-800/80 rounded-lg border border-slate-700/60 space-y-1">
              <div className="font-bold text-red-300 flex items-center justify-between">
                <span>2. Stock Shortage 🚨</span>
                <span className="text-[9px] bg-slate-700 px-1 rounded">Inspect</span>
              </div>
              <p className="text-[11px] text-slate-300">Black T-Shirt / M (5 available vs 10 required in ORD-1024).</p>
              <button
                onClick={() => { setSelectedOrderId('ORD-1024'); setActiveTab('orders'); }}
                className="mt-1 w-full py-1 bg-slate-700 hover:bg-slate-600 text-white font-medium rounded text-[10px] cursor-pointer"
              >
                View ORD-1024 🔍
              </button>
            </div>

            <div className="p-2.5 bg-slate-800/80 rounded-lg border border-slate-700/60 space-y-1">
              <div className="font-bold text-emerald-300 flex items-center justify-between">
                <span>3. Smart Decision 🧠</span>
                <span className="text-[9px] bg-slate-700 px-1 rounded">Allocate</span>
              </div>
              <p className="text-[11px] text-slate-300">Allocates 7 available units + triggers replenishment task for 3.</p>
              <button
                onClick={() => setActiveTab('allocation')}
                className="mt-1 w-full py-1 bg-slate-700 hover:bg-slate-600 text-white font-medium rounded text-[10px] cursor-pointer"
              >
                Open Allocation 🎯
              </button>
            </div>

            <div className="p-2.5 bg-slate-800/80 rounded-lg border border-slate-700/60 space-y-1">
              <div className="font-bold text-blue-300 flex items-center justify-between">
                <span>4. Picking & Route 👷</span>
                <span className="text-[9px] bg-slate-700 px-1 rounded">Execute</span>
              </div>
              <p className="text-[11px] text-slate-300">Optimized serpentine path (A-12-B → A-13-B → A-14-C) saving 35% time.</p>
              <button
                onClick={() => setActiveTab('picking-packing')}
                className="mt-1 w-full py-1 bg-slate-700 hover:bg-slate-600 text-white font-medium rounded text-[10px] cursor-pointer"
              >
                Open Pick Route 🗺️
              </button>
            </div>

            <div className="p-2.5 bg-slate-800/80 rounded-lg border border-slate-700/60 space-y-1">
              <div className="font-bold text-purple-300 flex items-center justify-between">
                <span>5. QC & Dispatch 🚚</span>
                <span className="text-[9px] bg-slate-700 px-1 rounded">Resolve</span>
              </div>
              <p className="text-[11px] text-slate-300">QC sign-off, carrier manifest generation, and analytics update.</p>
              <button
                onClick={() => setActiveTab('dispatch')}
                className="mt-1 w-full py-1 bg-slate-700 hover:bg-slate-600 text-white font-medium rounded text-[10px] cursor-pointer"
              >
                Go to Dispatch 📦
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Hero Quick Banner / Status Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-slate-200/90 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">Fashion Fulfillment Command Center</h2>
            <span className="px-2 py-0.5 text-xs font-semibold bg-slate-900 text-white rounded">Live DC-East</span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Rule-based multi-dimensional SKU tracking, automated priority allocation, and floor bottleneck mitigation.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('allocation')}
            className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg flex items-center gap-2 transition-all shadow-xs cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Open Decision Engine</span>
          </button>
          <button
            onClick={simulateLiveOperations}
            className="px-3 py-2 bg-slate-100 hover:bg-slate-200/80 text-slate-700 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors border border-slate-200 cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5 text-amber-600" />
            <span>Simulate Shift Rush</span>
          </button>
        </div>
      </div>

      {/* 1. Top KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Total Orders */}
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs hover:border-slate-300 transition-colors">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-medium text-slate-500">Total Orders</span>
            <div className="p-1.5 rounded-md bg-slate-100 text-slate-700">
              <ShoppingBag className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900 font-mono-code">{metrics.kpis.totalOrders}</div>
          <div className="flex items-center gap-1 text-[11px] text-emerald-700 mt-1">
            <TrendingUp className="w-3.5 h-3.5" />
            <span className="font-semibold">+18.4%</span>
            <span className="text-slate-500">vs yesterday</span>
          </div>
        </div>

        {/* Pending Orders */}
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs hover:border-slate-300 transition-colors">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-medium text-slate-500">Pending Orders</span>
            <div className="p-1.5 rounded-md bg-amber-50 text-amber-700">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900 font-mono-code">{metrics.kpis.pendingOrders}</div>
          <div className="text-[11px] text-slate-500 mt-1">
            <span className="font-semibold text-slate-800">{orders.filter(o => o.status === 'Created').length}</span> unallocated in queue
          </div>
        </div>

        {/* Low Stock Items */}
        <div
          onClick={() => setActiveTab('inventory')}
          className="bg-white p-4 rounded-xl border border-amber-200/80 shadow-xs hover:border-amber-400 transition-colors cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-medium text-amber-800">Low Stock SKUs</span>
            <div className="p-1.5 rounded-md bg-amber-100/70 text-amber-700 group-hover:scale-105 transition-transform">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-amber-700 font-mono-code">{metrics.kpis.lowStockItemsCount}</div>
          <div className="text-[11px] text-amber-800/80 mt-1 flex items-center justify-between">
            <span>Critical: Black T-Shirt / M</span>
            <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </div>

        {/* Orders At Risk */}
        <div
          onClick={() => setActiveTab('orders')}
          className="bg-white p-4 rounded-xl border border-red-200/80 shadow-xs hover:border-red-400 transition-colors cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-medium text-red-800">Orders At SLA Risk</span>
            <div className="p-1.5 rounded-md bg-red-100 text-red-700 group-hover:scale-105 transition-transform">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-red-600 font-mono-code">{metrics.kpis.ordersAtRiskCount}</div>
          <div className="text-[11px] text-red-700 mt-1 flex items-center justify-between">
            <span>ORD-1024 (42m left)</span>
            <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </div>

        {/* Ready to Dispatch */}
        <div
          onClick={() => setActiveTab('dispatch')}
          className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs hover:border-slate-300 transition-colors cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-medium text-slate-500">Ready to Dispatch</span>
            <div className="p-1.5 rounded-md bg-emerald-50 text-emerald-700 group-hover:scale-105 transition-transform">
              <Send className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-slate-900 font-mono-code">{metrics.kpis.readyToDispatchCount}</div>
          <div className="text-[11px] text-slate-500 mt-1 flex items-center justify-between">
            <span>Carrier cutoff: 02:00 PM</span>
            <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </div>
      </div>

      {/* 2. Main Dashboard Split: Health Score & Today's Operations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* A. Warehouse Health Score */}
        <div className="lg:col-span-5 bg-white p-5 rounded-xl border border-slate-200/90 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <h3 className="text-sm font-bold text-slate-900">Warehouse Health Index</h3>
              </div>
              <span className={`px-2 py-0.5 text-xs font-bold rounded ${
                metrics.healthScore >= 80 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
              }`}>
                {metrics.healthLabel}
              </span>
            </div>

            {/* Score Big Display */}
            <div className="my-5 flex items-baseline gap-3">
              <span className="text-5xl font-extrabold text-slate-900 font-mono-code tracking-tight">
                {metrics.healthScore}
              </span>
              <span className="text-slate-400 text-lg font-medium">/ 100</span>
              <span className="text-xs text-slate-500 ml-auto text-right">
                Target: <span className="font-semibold text-slate-800">92+</span>
              </span>
            </div>

            {/* Breakdown Sub-scores */}
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-600 font-medium">Inventory Accuracy</span>
                  <span className="font-semibold text-slate-900 font-mono-code">{metrics.breakdown.inventoryHealth}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-slate-800 rounded-full" style={{ width: `${metrics.breakdown.inventoryHealth}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-600 font-medium">Fulfillment Rate</span>
                  <span className="font-semibold text-slate-900 font-mono-code">{metrics.breakdown.fulfillmentRate}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-600 rounded-full" style={{ width: `${metrics.breakdown.fulfillmentRate}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-600 font-medium">Picking Efficiency (Zone A-C)</span>
                  <span className="font-semibold text-slate-900 font-mono-code">{metrics.breakdown.pickingEfficiency}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: `${metrics.breakdown.pickingEfficiency}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-600 font-medium">Stock Availability (Fashion Sizes)</span>
                  <span className="font-semibold text-slate-900 font-mono-code">{metrics.breakdown.stockAvailability}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-slate-700 rounded-full" style={{ width: `${metrics.breakdown.stockAvailability}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-600 font-medium">SLA Compliance Guarantee</span>
                  <span className="font-semibold text-slate-900 font-mono-code">{metrics.breakdown.slaPerformance}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-600 rounded-full" style={{ width: `${metrics.breakdown.slaPerformance}%` }} />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between">
            <span>Calculated every 60s from WMS telemetry</span>
            <button
              onClick={() => setActiveTab('analytics')}
              className="text-slate-800 font-semibold hover:underline flex items-center gap-1"
            >
              View Analytics <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* B. Today's Operations Progress & Bottleneck Detection */}
        <div className="lg:col-span-7 bg-white p-5 rounded-xl border border-slate-200/90 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-slate-700" />
                <h3 className="text-sm font-bold text-slate-900">Today's Fulfillment Pipeline</h3>
              </div>
              <span className="text-xs text-slate-500 font-mono-code">Shift 01 Progress</span>
            </div>

            {/* Horizontal Timeline Visualization */}
            <div className="my-5 grid grid-cols-4 gap-2 text-center relative">
              {/* Step 1 */}
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <div className="text-[11px] font-semibold text-slate-500 uppercase">Received</div>
                <div className="text-xl font-bold text-slate-900 font-mono-code mt-1">{metrics.todayOperations.ordersReceived}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">100% Inflow</div>
              </div>

              {/* Step 2 */}
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <div className="text-[11px] font-semibold text-slate-500 uppercase">Picked</div>
                <div className="text-xl font-bold text-slate-900 font-mono-code mt-1">{metrics.todayOperations.ordersPicked}</div>
                <div className="text-[10px] text-emerald-600 font-medium mt-0.5">{pickedPct}% of wave</div>
              </div>

              {/* Step 3 */}
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <div className="text-[11px] font-semibold text-slate-500 uppercase">Packed & QC</div>
                <div className="text-xl font-bold text-slate-900 font-mono-code mt-1">{metrics.todayOperations.ordersPacked}</div>
                <div className="text-[10px] text-emerald-600 font-medium mt-0.5">{packedPct}% verified</div>
              </div>

              {/* Step 4 */}
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <div className="text-[11px] font-semibold text-slate-500 uppercase">Dispatched</div>
                <div className="text-xl font-bold text-emerald-700 font-mono-code mt-1">{metrics.todayOperations.ordersDispatched}</div>
                <div className="text-[10px] text-slate-500 mt-0.5">{dispatchedPct}% departed</div>
              </div>
            </div>

            {/* Live Bottleneck Alert Callout */}
            <div className="p-3.5 rounded-lg bg-amber-50/70 border border-amber-200/80">
              <div className="flex items-start gap-2.5">
                <AlertOctagon className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div className="flex-1 text-xs">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-amber-900">Current Operational Bottleneck: Zone B Picking</span>
                    <span className="text-[11px] font-bold text-amber-800 bg-amber-200/60 px-1.5 py-0.2 rounded font-mono-code">
                      42% of delays
                    </span>
                  </div>
                  <p className="text-slate-600 text-[11px] leading-relaxed">
                    Zone B (Selvedge Denim & Hoodies) has 14 high-priority orders waiting for pick verification. Zone C (Formal Shirts) is operating with 40% idle staff.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500">Suggested Action: Shift 2 pickers to Zone B</span>
            <button
              onClick={() => {
                const rec = recommendations.find(r => r.actionType === 'reallocate_workers');
                if (rec) executeRecommendation(rec.id);
              }}
              className="px-3 py-1.5 bg-amber-700 hover:bg-amber-800 text-white rounded text-xs font-semibold transition-colors cursor-pointer"
            >
              Execute Worker Shift
            </button>
          </div>
        </div>
      </div>

      {/* 3. Critical Alerts Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-red-600" />
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Critical Operational Alerts</h3>
          </div>
          <span className="text-xs text-slate-500">Requires Immediate Resolution</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Alert 1 */}
          <div className="p-3 bg-red-50/60 border border-red-200 rounded-lg text-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-red-900">Black T-Shirt / M Low</span>
                <span className="px-1.5 py-0.2 text-[9px] font-bold bg-red-200 text-red-800 rounded">5 Left</span>
              </div>
              <p className="text-[11px] text-red-800/80">Bin A-12-B stock below safety minimum of 15 units.</p>
            </div>
            <button
              onClick={() => setActiveTab('inventory')}
              className="mt-2 text-[11px] font-semibold text-red-900 hover:underline flex items-center gap-1"
            >
              Inspect Stock Matrix <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {/* Alert 2 */}
          <div className="p-3 bg-amber-50/60 border border-amber-200 rounded-lg text-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-amber-900">Order #ORD-1024 SLA</span>
                <span className="px-1.5 py-0.2 text-[9px] font-bold bg-amber-200 text-amber-800 rounded font-mono-code">42m</span>
              </div>
              <p className="text-[11px] text-amber-800/80">VIP Retail runway order SLA risk due to partial pick.</p>
            </div>
            <button
              onClick={() => { setSelectedOrderId('ORD-1024'); setActiveTab('orders'); }}
              className="mt-2 text-[11px] font-semibold text-amber-900 hover:underline flex items-center gap-1"
            >
              Open Order Detail <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {/* Alert 3 */}
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-slate-800">3 Damaged Items</span>
                <span className="px-1.5 py-0.2 text-[9px] font-bold bg-slate-200 text-slate-700 rounded">Quarantine</span>
              </div>
              <p className="text-[11px] text-slate-600">Fabric seam pulls reported in Bin A-12-B during pick wave.</p>
            </div>
            <button
              onClick={() => setActiveTab('exceptions')}
              className="mt-2 text-[11px] font-semibold text-slate-800 hover:underline flex items-center gap-1"
            >
              Exception Center <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {/* Alert 4 */}
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-slate-800">Carrier Cutoff (FedEx)</span>
                <span className="px-1.5 py-0.2 text-[9px] font-bold bg-slate-200 text-slate-700 rounded font-mono-code">02:00 PM</span>
              </div>
              <p className="text-[11px] text-slate-600">14 ready packages must be staged at Bay 04 in 1h 20m.</p>
            </div>
            <button
              onClick={() => setActiveTab('dispatch')}
              className="mt-2 text-[11px] font-semibold text-slate-800 hover:underline flex items-center gap-1"
            >
              Staging Manifest <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* 4. Smart Recommendations (The Decision Engine Heart) */}
      <div className="bg-white rounded-xl border border-slate-200/90 shadow-xs overflow-hidden">
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 bg-amber-400 text-slate-950 rounded-md font-bold">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold tracking-tight">Smart Decision Recommendations</h3>
              <p className="text-[11px] text-slate-400">
                Autonomous heuristic engine calculating priority allocations, workload balancing & reorder requirements
              </p>
            </div>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 bg-slate-800 text-amber-300 rounded border border-slate-700">
            {pendingRecs.length} Actionable Insights
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {pendingRecs.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-xs">
              All recommended operational decisions have been executed or dismissed. Warehouse operating at peak optimization.
            </div>
          ) : (
            pendingRecs.map(rec => (
              <div key={rec.id} className="p-5 hover:bg-slate-50/60 transition-colors">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1.5 max-w-3xl">
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                        rec.category === 'Shortage' ? 'bg-red-100 text-red-700' :
                        rec.category === 'Workload' ? 'bg-amber-100 text-amber-800' :
                        rec.category === 'SLA_Risk' ? 'bg-purple-100 text-purple-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {rec.category.replace('_', ' ')}
                      </span>
                      <h4 className="text-sm font-bold text-slate-900">{rec.title}</h4>
                      <span className="text-[11px] text-slate-400">· {rec.timestamp}</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-slate-600 pt-1">
                      <div>
                        <span className="font-semibold text-slate-800">Problem:</span> {rec.problem}
                      </div>
                      <div>
                        <span className="font-semibold text-slate-800">Reason:</span> {rec.reason}
                      </div>
                    </div>

                    <div className="text-xs bg-slate-50 p-2.5 rounded-md border border-slate-200/70 text-slate-700">
                      <span className="font-bold text-slate-900">Recommended Action:</span> {rec.recommendedAction}
                      <span className="block text-[11px] text-emerald-700 font-semibold mt-0.5">
                        Impact: {rec.impact}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => dismissRecommendation(rec.id)}
                      className="px-3 py-2 text-xs text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-md transition-colors"
                    >
                      Dismiss
                    </button>
                    <button
                      onClick={() => executeRecommendation(rec.id)}
                      className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-md text-xs font-semibold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      <span>Execute Decision</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
