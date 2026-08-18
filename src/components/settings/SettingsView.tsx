import React, { useState } from 'react';
import {
  Sliders,
  Save,
  ShieldCheck,
  MapPin,
  Truck,
  Sparkles,
  Layers,
  Clock,
  RotateCcw
} from 'lucide-react';
import { useWarehouse } from '../../context/WarehouseContext';

export const SettingsView: React.FC = () => {
  const { addToast, resetToDemoState } = useWarehouse();

  const [vipSlaMinutes, setVipSlaMinutes] = useState(120);
  const [safetyBufferPct, setSafetyBufferPct] = useState(15);
  const [autoAllocationEnabled, setAutoAllocationEnabled] = useState(true);
  const [serpentineRouting, setSerpentineRouting] = useState(true);
  const [carrierCutoffTime, setCarrierCutoffTime] = useState('14:00');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('Configuration Saved', 'Warehouse operations rules & SLA parameters updated.', 'success');
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-900 tracking-tight">Facility & Heuristic Rules Settings</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Configure automated decision thresholds, warehouse zones, and SLA timers.
          </p>
        </div>

        <button
          onClick={resetToDemoState}
          className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 border border-slate-200 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Defaults</span>
        </button>
      </div>

      <form onSubmit={handleSave} className="space-y-6 text-xs">
        {/* Decision Engine Heuristics */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100 font-bold text-slate-900">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Smart Decision Engine Parameters</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                VIP Guaranteed SLA Window (Minutes)
              </label>
              <input
                type="number"
                value={vipSlaMinutes}
                onChange={e => setVipSlaMinutes(parseInt(e.target.value) || 120)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded text-xs font-mono-code focus:bg-white focus:outline-hidden"
              />
              <span className="text-[11px] text-slate-500 mt-0.5 block">
                Orders nearing this threshold get automatic priority bump in pick waves.
              </span>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                Safety Stock Minimum Buffer (%)
              </label>
              <input
                type="number"
                value={safetyBufferPct}
                onChange={e => setSafetyBufferPct(parseInt(e.target.value) || 15)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded text-xs font-mono-code focus:bg-white focus:outline-hidden"
              />
              <span className="text-[11px] text-slate-500 mt-0.5 block">
                Triggers reorder recommendations when active stock dips below threshold.
              </span>
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={autoAllocationEnabled}
                onChange={e => setAutoAllocationEnabled(e.target.checked)}
                className="rounded border-slate-300 text-slate-900 focus:ring-slate-900"
              />
              <span className="font-semibold text-slate-800">
                Enable Autonomous Stock Shortage Partial Allocation
              </span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={serpentineRouting}
                onChange={e => setSerpentineRouting(e.target.checked)}
                className="rounded border-slate-300 text-slate-900 focus:ring-slate-900"
              />
              <span className="font-semibold text-slate-800">
                Optimize Picker Foot Paths with Serpentine Wave Routing
              </span>
            </label>
          </div>
        </div>

        {/* Warehouse Zone Mapping */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100 font-bold text-slate-900">
            <MapPin className="w-4 h-4 text-slate-600" />
            <span>Warehouse Zones & Storage Bays</span>
          </div>

          <div className="space-y-3">
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-900 font-mono-code">Zone A</span>
                <span className="text-slate-500 ml-2">— Lightweight Tops & T-Shirts (Aisles 01-15)</span>
              </div>
              <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-semibold text-[10px]">
                High Velocity Pick
              </span>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-900 font-mono-code">Zone B</span>
                <span className="text-slate-500 ml-2">— Denim, Jeans & Heavy Fleece Hoodies (Aisles 01-12)</span>
              </div>
              <span className="px-2 py-0.5 bg-amber-100 text-amber-800 rounded font-semibold text-[10px]">
                Heavy Cart Route
              </span>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-900 font-mono-code">Zone C</span>
                <span className="text-slate-500 ml-2">— Poplin Formal Shirts & Linen Dresses (Aisles 01-10)</span>
              </div>
              <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded font-semibold text-[10px]">
                Hanger Bay & Delicate
              </span>
            </div>
          </div>
        </div>

        {/* Carrier Integrations */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100 font-bold text-slate-900">
            <Truck className="w-4 h-4 text-slate-600" />
            <span>Carrier Integration & Pickup Cutoffs</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                Daily Final Carrier Pickup Cutoff
              </label>
              <input
                type="time"
                value={carrierCutoffTime}
                onChange={e => setCarrierCutoffTime(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded text-xs font-mono-code focus:bg-white focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                Primary Ground Logistics Partner
              </label>
              <select className="w-full p-2 bg-slate-50 border border-slate-200 rounded text-xs font-semibold focus:bg-white focus:outline-hidden">
                <option>FedEx Ground & Express Priority</option>
                <option>DHL Worldwide Express</option>
                <option>UPS Logistics Direct</option>
              </select>
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-semibold flex items-center gap-2 shadow-xs cursor-pointer"
          >
            <Save className="w-4 h-4 text-amber-400" />
            <span>Save Configuration</span>
          </button>
        </div>
      </form>
    </div>
  );
};
