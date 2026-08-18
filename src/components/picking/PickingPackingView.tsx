import React, { useState } from 'react';
import {
  Truck,
  Package,
  CheckCircle2,
  AlertTriangle,
  MapPin,
  Clock,
  Scan,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  TrendingDown,
  Navigation,
  Box,
  Printer
} from 'lucide-react';
import { useWarehouse } from '../../context/WarehouseContext';
import { PickingBatch, PickingRouteStep } from '../../types';

export const PickingPackingView: React.FC = () => {
  const {
    pickingBatches,
    orders,
    togglePickStepStatus,
    completePickBatch,
    packOrderItems,
    qcApproveOrder,
    addToast
  } = useWarehouse();

  const [activeTab, setActiveTab] = useState<'picking' | 'packing'>('picking');
  const [selectedBatchId, setSelectedBatchId] = useState<string>(pickingBatches[0]?.id || '');
  const [scannedBarcode, setScannedBarcode] = useState<string>('');

  const currentBatch = pickingBatches.find(b => b.id === selectedBatchId) || pickingBatches[0];
  const packingOrders = orders.filter(o => o.status === 'Packing' || o.status === 'Quality Check');

  const handleSimulateScan = (step: PickingRouteStep) => {
    togglePickStepStatus(currentBatch.id, step.stepNumber, 'picked');
  };

  const handleManualScanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scannedBarcode || !currentBatch) return;

    const matchedStep = currentBatch.steps.find(
      s => s.sku.toLowerCase() === scannedBarcode.toLowerCase() ||
           s.binLocation.toLowerCase() === scannedBarcode.toLowerCase()
    );

    if (matchedStep) {
      togglePickStepStatus(currentBatch.id, matchedStep.stepNumber, 'picked');
      setScannedBarcode('');
    } else {
      addToast('Barcode Mismatch', `No SKU or Bin matching "${scannedBarcode}" in this wave.`, 'error');
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Top Header & Sub-Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 tracking-tight">Warehouse Floor Execution</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Serpentine route navigation, digital barcode scanning, and packing quality control.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="flex bg-slate-200/80 p-1 rounded-lg text-xs font-semibold">
          <button
            onClick={() => setActiveTab('picking')}
            className={`px-4 py-1.5 rounded-md transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'picking'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Truck className="w-3.5 h-3.5" />
            <span>Zone Picking Waves</span>
          </button>

          <button
            onClick={() => setActiveTab('packing')}
            className={`px-4 py-1.5 rounded-md transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'packing'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Package className="w-3.5 h-3.5" />
            <span>Packing & QC Staging ({packingOrders.length})</span>
          </button>
        </div>
      </div>

      {activeTab === 'picking' ? (
        <div className="space-y-6">
          {/* Wave Selector Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
            {pickingBatches.map(batch => {
              const isSelected = batch.id === currentBatch?.id;
              const isDone = batch.status === 'Completed';

              return (
                <button
                  key={batch.id}
                  onClick={() => setSelectedBatchId(batch.id)}
                  className={`p-3 rounded-xl border text-left transition-all shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                      : 'bg-white text-slate-800 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-bold font-mono-code text-xs">{batch.batchNumber}</span>
                    <span className={`text-[10px] px-1.5 py-0.2 rounded font-semibold ${
                      isDone
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : isSelected ? 'bg-amber-400 text-slate-950' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {batch.status}
                    </span>
                  </div>
                  <div className={`text-[11px] mt-1 ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                    {batch.zone} · {batch.pickedItems}/{batch.steps.length} items
                  </div>
                </button>
              );
            })}
          </div>

          {currentBatch && (
            <>
              {/* Route Optimization Visualization Box */}
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-slate-900 text-white rounded-md">
                      <Navigation className="w-4 h-4 text-amber-400" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                        Optimized Serpentine Pick Route — {currentBatch.batchNumber}
                      </h3>
                      <p className="text-[11px] text-slate-500">
                        Assigned Picker: <strong className="text-slate-800">{currentBatch.assignedPicker}</strong>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs">
                    <div className="flex items-center gap-1.5 text-slate-600">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>Est. Distance: <strong className="text-slate-900 font-mono-code">{currentBatch.estimatedDistanceMeters}m</strong></span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-600">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>Est. Time: <strong className="text-slate-900 font-mono-code">{currentBatch.estimatedTimeMinutes} min</strong></span>
                    </div>
                    <div className="flex items-center gap-1 text-emerald-700 bg-emerald-50 px-2 py-1 rounded font-semibold border border-emerald-200">
                      <TrendingDown className="w-3.5 h-3.5" />
                      <span>Saved {currentBatch.timeSavedMinutes} mins</span>
                    </div>
                  </div>
                </div>

                {/* Visual Route Path Map */}
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 overflow-x-auto">
                  <div className="flex items-center gap-2 min-w-max">
                    <div className="px-3 py-1.5 bg-slate-800 text-white text-xs font-bold rounded-lg font-mono-code">
                      START: Cart Bay
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400" />

                    {currentBatch.steps.map((step, idx) => {
                      const isPicked = step.status === 'picked';
                      const isMissing = step.status === 'missing';
                      const isDamaged = step.status === 'damaged';

                      return (
                        <React.Fragment key={step.stepNumber}>
                          <div className={`p-2.5 rounded-lg border text-xs min-w-[140px] transition-all ${
                            isPicked ? 'bg-emerald-50 border-emerald-300 text-emerald-900' :
                            isDamaged ? 'bg-red-50 border-red-300 text-red-900' :
                            isMissing ? 'bg-amber-50 border-amber-300 text-amber-900' :
                            'bg-white border-slate-300 text-slate-900 shadow-2xs'
                          }`}>
                            <div className="flex items-center justify-between font-mono-code font-bold text-[11px]">
                              <span>Stop #{step.stepNumber}</span>
                              <span className="px-1.5 py-0.2 rounded bg-slate-100 text-slate-800 font-semibold">
                                {step.binLocation}
                              </span>
                            </div>
                            <div className="text-[11px] font-semibold truncate mt-1">{step.productName}</div>
                            <div className="text-[10px] text-slate-500 font-mono-code">
                              {step.color} / {step.size} (Qty: {step.quantity})
                            </div>
                            <div className="mt-1 flex items-center justify-between text-[10px] font-bold">
                              <span>Order: {step.orderNumber}</span>
                              {isPicked && <span className="text-emerald-700">✔ Picked</span>}
                            </div>
                          </div>

                          {idx < currentBatch.steps.length - 1 && (
                            <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                          )}
                        </React.Fragment>
                      );
                    })}

                    <ArrowRight className="w-4 h-4 text-slate-400" />
                    <div className="px-3 py-1.5 bg-slate-900 text-white text-xs font-bold rounded-lg font-mono-code">
                      DESTINATION: Pack Station #01
                    </div>
                  </div>
                </div>

                {/* Handheld Barcode Scanner Simulation Input */}
                <form onSubmit={handleManualScanSubmit} className="flex items-center gap-3 pt-2">
                  <div className="relative flex-1">
                    <Scan className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Simulate Barcode Scanner: Scan SKU (e.g. TSH-CL01-BLK-M) or Bin (A-12-B)..."
                      value={scannedBarcode}
                      onChange={e => setScannedBarcode(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono-code focus:bg-white focus:outline-hidden"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg shrink-0 cursor-pointer"
                  >
                    Simulate Scan
                  </button>
                </form>
              </div>

              {/* Step-by-Step Pick Ticket List */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
                <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Pick Verification Tickets ({currentBatch.steps.length} stops)
                  </h4>
                  {currentBatch.status !== 'Completed' && (
                    <button
                      onClick={() => completePickBatch(currentBatch.id)}
                      className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Complete Pick Wave & Hand Off
                    </button>
                  )}
                </div>

                <div className="divide-y divide-slate-100">
                  {currentBatch.steps.map(step => (
                    <div key={step.stepNumber} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/60">
                      <div className="flex items-start gap-3">
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                          step.status === 'picked' ? 'bg-emerald-600 text-white' :
                          step.status === 'damaged' ? 'bg-red-600 text-white' :
                          step.status === 'missing' ? 'bg-amber-500 text-white' :
                          'bg-slate-800 text-white font-mono-code'
                        }`}>
                          {step.status === 'picked' ? <CheckCircle2 className="w-4 h-4" /> : step.stepNumber}
                        </div>

                        <div>
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 bg-slate-900 text-white rounded font-mono-code font-bold text-xs">
                              {step.binLocation}
                            </span>
                            <span className="font-bold text-slate-900 text-xs">{step.productName}</span>
                            <span className="text-[11px] text-slate-500 font-mono-code">· {step.sku}</span>
                          </div>

                          <div className="flex items-center gap-3 text-xs text-slate-600 mt-1">
                            <div className="flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: step.colorHex }} />
                              <span>{step.color}</span>
                            </div>
                            <span>Size: <strong className="font-mono-code text-slate-800">{step.size}</strong></span>
                            <span>Pick Qty: <strong className="font-mono-code text-slate-900 text-sm">×{step.quantity}</strong></span>
                            <span className="text-slate-400">|</span>
                            <span>Order #{step.orderNumber}</span>
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center gap-2 shrink-0">
                        {step.status === 'picked' ? (
                          <span className="px-3 py-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded text-xs font-bold flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Verified in Cart ({step.pickedAt})</span>
                          </span>
                        ) : (
                          <>
                            <button
                              onClick={() => handleSimulateScan(step)}
                              className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded flex items-center gap-1.5 cursor-pointer shadow-xs"
                            >
                              <Scan className="w-3.5 h-3.5 text-amber-400" />
                              <span>Scan & Pick</span>
                            </button>

                            <button
                              onClick={() => togglePickStepStatus(currentBatch.id, step.stepNumber, 'damaged')}
                              className="px-2.5 py-1.5 bg-slate-100 hover:bg-red-50 hover:text-red-700 text-slate-600 text-xs font-medium rounded transition-colors cursor-pointer"
                              title="Flag Damaged Garment"
                            >
                              Report Damaged
                            </button>

                            <button
                              onClick={() => togglePickStepStatus(currentBatch.id, step.stepNumber, 'missing')}
                              className="px-2.5 py-1.5 bg-slate-100 hover:bg-amber-50 hover:text-amber-800 text-slate-600 text-xs font-medium rounded transition-colors cursor-pointer"
                              title="Bin Count Discrepancy"
                            >
                              Report Missing
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      ) : (
        /* PACKING & QC STATION MODE */
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Active Station</span>
              <div className="font-bold text-slate-900 text-sm">Packing Station #01 — Apparel Line</div>
              <div className="text-slate-500">Operator: Maya Lin · Thermal Printer Online</div>
            </div>
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Garment Fold & Pack SLA</span>
              <div className="font-semibold text-slate-800">Target: &lt; 90 seconds per order</div>
              <div className="text-emerald-700 font-medium">Average Today: 74s</div>
            </div>
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Quality Inspection Policy</span>
              <div className="font-semibold text-slate-800">100% Sizing Tag & Stitching Check</div>
              <div className="text-slate-500">Zero defect tolerance for VIP accounts</div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Orders in Packing & QC Staging ({packingOrders.length})
              </h4>
            </div>

            <div className="divide-y divide-slate-100">
              {packingOrders.length === 0 ? (
                <div className="p-8 text-center text-slate-400 text-xs">
                  No orders currently waiting in packing bay. Complete a pick wave above to route orders here.
                </div>
              ) : (
                packingOrders.map(order => (
                  <div key={order.id} className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono-code font-bold text-slate-900 text-sm">{order.orderNumber}</span>
                        <span className="text-xs text-slate-600">· {order.customerName}</span>
                        <span className="px-2 py-0.5 text-[10px] font-bold bg-purple-100 text-purple-800 rounded">
                          {order.status}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-slate-600">
                        <span>Items: <strong className="text-slate-900">{order.items.length} garments</strong></span>
                        <span>· Destination: <strong className="text-slate-800">{order.shippingAddress}</strong></span>
                      </div>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {order.items.map(i => (
                          <span key={i.id} className="px-2 py-1 bg-slate-100 rounded text-[11px] font-mono-code text-slate-700">
                            {i.productName} ({i.color} / {i.size} ×{i.quantity})
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {order.status === 'Packing' ? (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => packOrderItems(order.id, 'Box A (Garment Flat)')}
                            className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded text-xs font-semibold cursor-pointer"
                          >
                            Box A (Flat)
                          </button>
                          <button
                            onClick={() => packOrderItems(order.id, 'Box B (Apparel Medium)')}
                            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-xs"
                          >
                            <Box className="w-3.5 h-3.5 text-amber-400" />
                            <span>Pack & Route to QC</span>
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => qcApproveOrder(order.id, false, 'Stitching defect detected during final QC')}
                            className="px-3 py-2 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 rounded text-xs font-semibold cursor-pointer"
                          >
                            Flag Defect
                          </button>
                          <button
                            onClick={() => qcApproveOrder(order.id, true)}
                            className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-xs"
                          >
                            <ShieldCheck className="w-3.5 h-3.5" />
                            <span>QC Sign-off & Stage for Dispatch</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
