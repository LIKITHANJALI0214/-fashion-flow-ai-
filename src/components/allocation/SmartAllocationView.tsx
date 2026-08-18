import React, { useState } from 'react';
import {
  Cpu,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  Package,
  Layers,
  ChevronRight,
  TrendingUp,
  Clock
} from 'lucide-react';
import { useWarehouse } from '../../context/WarehouseContext';
import { Order, FashionProduct } from '../../types';

export const SmartAllocationView: React.FC = () => {
  const {
    orders,
    products,
    allocateOrder,
    batchAllocateAll,
    setSelectedOrderId,
    addToast
  } = useWarehouse();

  const [selectedAllocationOrder, setSelectedAllocationOrder] = useState<string | null>(null);

  // Helper to find stock availability for a SKU
  const getSkuStock = (sku: string) => {
    for (const prod of products) {
      const variant = prod.variants.find(v => v.sku === sku);
      if (variant) return variant;
    }
    return null;
  };

  const pendingAllocationOrders = orders.filter(o => o.status === 'Created' || o.status === 'Allocated');

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Hero Decision Engine Header */}
      <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-sm border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-amber-400 text-slate-950 rounded-lg font-bold">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold tracking-tight">Smart Inventory Allocation Engine</h2>
              <p className="text-xs text-slate-400">
                Autonomous heuristic engine matching customer order priority with scarce fashion stock
              </p>
            </div>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed pt-1">
            Instead of naive first-come first-served stock depletion, the engine analyzes order priority, guaranteed SLA deadlines, customer tier, and active bin inventory to maximize fulfillment rate and protect high-value VIP accounts.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <button
            onClick={batchAllocateAll}
            className="px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-lg text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-slate-950" />
            <span>Run Heuristic Auto-Allocation</span>
          </button>
        </div>
      </div>

      {/* Decision Engine Heuristic Workflow Visualization */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
        <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">
          Smart Decision Logic Flow
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
            <div className="flex items-center gap-2 font-bold text-slate-900 mb-1">
              <span className="w-5 h-5 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px]">1</span>
              <span>Priority & SLA Audit</span>
            </div>
            <p className="text-[11px] text-slate-600">
              Ranks inbound orders by customer tier (VIP vs Standard) and remaining SLA window (2h vs 24h).
            </p>
          </div>

          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
            <div className="flex items-center gap-2 font-bold text-slate-900 mb-1">
              <span className="w-5 h-5 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px]">2</span>
              <span>Multi-SKU Bin Check</span>
            </div>
            <p className="text-[11px] text-slate-600">
              Inspects exact Color × Size variants across active pick bins (A-12-B) and Reserve Racks.
            </p>
          </div>

          <div className="p-3 bg-amber-50/70 rounded-lg border border-amber-200">
            <div className="flex items-center gap-2 font-bold text-amber-900 mb-1">
              <span className="w-5 h-5 rounded-full bg-amber-500 text-white flex items-center justify-center text-[10px]">3</span>
              <span>Shortage Split Decision</span>
            </div>
            <p className="text-[11px] text-amber-800">
              Allocates available stock to urgent orders rather than blocking entire shipment.
            </p>
          </div>

          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
            <div className="flex items-center gap-2 font-bold text-slate-900 mb-1">
              <span className="w-5 h-5 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px]">4</span>
              <span>Replenish PO Trigger</span>
            </div>
            <p className="text-[11px] text-slate-600">
              Automatically logs replenishment task or emergency purchase order for shortage remainder.
            </p>
          </div>
        </div>
      </div>

      {/* Allocation Decisions Interactive Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-slate-700" />
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Live Order Allocation Queue ({pendingAllocationOrders.length})
            </h3>
          </div>
          <span className="text-xs text-slate-500">
            Prioritized by Critical SLA & Customer VIP Rank
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {pendingAllocationOrders.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-xs">
              All customer orders are fully allocated and progressed in the picking pipeline.
            </div>
          ) : (
            pendingAllocationOrders.map(order => {
              const isAllocated = order.status === 'Allocated';
              const totalRequired = order.items.reduce((s, i) => s + i.quantity, 0);
              const totalAllocated = order.items.reduce((s, i) => s + i.allocatedQuantity, 0);
              const hasShortage = totalAllocated < totalRequired && isAllocated;

              return (
                <div key={order.id} className="p-5 hover:bg-slate-50/60 transition-colors">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    {/* Order Metadata */}
                    <div className="space-y-1.5 max-w-xl">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono-code font-bold text-slate-900 text-sm">{order.orderNumber}</span>
                        <span className={`px-2 py-0.5 text-[10px] font-bold rounded ${
                          order.priority === 'Critical' ? 'bg-red-100 text-red-800' :
                          order.priority === 'High' ? 'bg-amber-100 text-amber-800' :
                          'bg-slate-100 text-slate-700'
                        }`}>
                          {order.priority}
                        </span>
                        <span className="text-slate-500 text-xs">· {order.customerName} ({order.customerType})</span>
                      </div>

                      {/* Line items preview */}
                      <div className="space-y-1 pt-1">
                        {order.items.map(item => {
                          const variantStock = getSkuStock(item.sku);
                          const availUnits = variantStock?.available ?? 0;

                          return (
                            <div key={item.id} className="flex items-center gap-3 text-xs bg-slate-50 p-2 rounded border border-slate-200/80 font-mono-code">
                              <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.colorHex }} />
                              <span className="font-semibold text-slate-800 font-sans">{item.productName} ({item.color} / {item.size})</span>
                              <span className="text-slate-400">·</span>
                              <span className="text-slate-700">Req: <strong>{item.quantity}</strong></span>
                              <span className="text-slate-400">·</span>
                              <span className={availUnits < item.quantity ? 'text-red-600 font-bold' : 'text-emerald-700 font-semibold'}>
                                Avail: {availUnits}
                              </span>
                              <span className="text-slate-400">·</span>
                              <span className="text-slate-500">Bin: {item.binLocation}</span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Smart Recommendation Reason Tag */}
                      <div className="text-xs text-slate-600 pt-1">
                        <span className="font-semibold text-slate-800">Engine Recommendation: </span>
                        {hasShortage || (isAllocated && order.smartDecision) ? (
                          <span className="text-amber-800 font-medium">
                            {order.smartDecision?.recommendation || `Allocate available ${totalAllocated} units and generate replenishment PO for ${totalRequired - totalAllocated} units.`}
                          </span>
                        ) : isAllocated ? (
                          <span className="text-emerald-700 font-medium">
                            100% Stock reserved in primary bins. Ready to release to Pick Wave.
                          </span>
                        ) : (
                          <span className="text-slate-600">
                            Allocate stock by SLA deadline ({order.slaMinutesRemaining}m left).
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Status & Decision Action Buttons */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5 shrink-0">
                      {isAllocated ? (
                        <div className="flex items-center gap-2">
                          <span className={`px-2.5 py-1 text-xs font-semibold rounded-md ${
                            hasShortage ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'bg-emerald-100 text-emerald-800'
                          }`}>
                            {hasShortage ? `Partially Allocated (${totalAllocated}/${totalRequired})` : 'Fully Allocated (100%)'}
                          </span>
                          <button
                            onClick={() => setSelectedOrderId(order.id)}
                            className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded text-xs font-medium cursor-pointer"
                          >
                            Review
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => allocateOrder(order.id)}
                            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-md text-xs font-semibold flex items-center gap-1.5 shadow-xs cursor-pointer"
                          >
                            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                            <span>Approve & Allocate</span>
                          </button>
                          <button
                            onClick={() => setSelectedOrderId(order.id)}
                            className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md text-xs font-medium cursor-pointer"
                          >
                            Modify
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Case Study Callout Box for Hackathon Presentation */}
      <div className="p-5 rounded-xl bg-slate-100 border border-slate-200 text-xs space-y-2">
        <div className="flex items-center gap-2 font-bold text-slate-900">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Real-World Fashion Problem Solved: Scarce Size Allocation</span>
        </div>
        <p className="text-slate-600 leading-relaxed">
          In typical apparel e-commerce, medium & large sizes experience 3.4x faster turnover than extra-small. When Order #ORD-1024 requested 10 units of Black T-Shirt / M with only 7 available, traditional systems fail with an error or cancel the entire order. <strong>WAREHOUSE IQ’s Decision Engine</strong> automatically reserves the 7 units to meet the VIP customer's immediate fashion week show, while simultaneously queuing an emergency stock pull from Reserve Racks for the remaining 3 units.
        </p>
      </div>
    </div>
  );
};
