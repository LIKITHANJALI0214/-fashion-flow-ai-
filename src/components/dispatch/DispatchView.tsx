import React, { useState } from 'react';
import {
  Send,
  Truck,
  CheckCircle2,
  Package,
  Printer,
  Barcode,
  Clock,
  ShieldCheck,
  Search,
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { useWarehouse } from '../../context/WarehouseContext';

export const DispatchView: React.FC = () => {
  const {
    dispatchPackages,
    dispatchOrder,
    addToast
  } = useWarehouse();

  const [carrierFilter, setCarrierFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredPackages = dispatchPackages.filter(pkg => {
    const matchesCarrier = carrierFilter === 'All' || pkg.carrier === carrierFilter;
    const matchesSearch =
      pkg.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pkg.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pkg.trackingNumber.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCarrier && matchesSearch;
  });

  const readyCount = dispatchPackages.filter(p => p.dispatchStatus === 'Ready for Dispatch').length;
  const dispatchedTodayCount = dispatchPackages.filter(p => p.dispatchStatus === 'Dispatched').length;

  const handlePrintManifest = (carrier: string) => {
    addToast('Carrier Manifest Generated', `${carrier} master pickup bill created with ${readyCount} staged cartons.`, 'info');
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 tracking-tight">Outbound Logistics & Dispatch Staging</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Carrier manifest generation, barcode scan handoff, and departure verification.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => handlePrintManifest('FedEx Express')}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors border border-slate-200 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-slate-600" />
            <span>Print FedEx Manifest</span>
          </button>
        </div>
      </div>

      {/* Dispatch Pipeline Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs">
          <div className="text-[11px] font-semibold text-slate-500 uppercase">Ready for QC</div>
          <div className="text-xl font-bold text-slate-800 font-mono-code mt-1">
            {dispatchPackages.filter(p => p.dispatchStatus === 'Ready for QC').length}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">At inspection station</div>
        </div>

        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs">
          <div className="text-[11px] font-semibold text-slate-500 uppercase">Quality Checked</div>
          <div className="text-xl font-bold text-slate-800 font-mono-code mt-1">
            {dispatchPackages.filter(p => p.dispatchStatus === 'Quality Checked').length}
          </div>
          <div className="text-[10px] text-teal-600 font-medium mt-0.5">Passed size & stitch audit</div>
        </div>

        <div className="p-4 bg-white rounded-xl border border-amber-200 shadow-xs">
          <div className="text-[11px] font-semibold text-amber-800 uppercase">Ready for Dispatch</div>
          <div className="text-xl font-bold text-amber-700 font-mono-code mt-1">
            {readyCount}
          </div>
          <div className="text-[10px] text-amber-700 mt-0.5">Staged at Bay 04</div>
        </div>

        <div className="p-4 bg-white rounded-xl border border-emerald-200 shadow-xs">
          <div className="text-[11px] font-semibold text-emerald-800 uppercase">Departed Today</div>
          <div className="text-xl font-bold text-emerald-700 font-mono-code mt-1">
            {dispatchedTodayCount}
          </div>
          <div className="text-[10px] text-emerald-600 mt-0.5">Carrier custody confirmed</div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="relative w-full sm:w-80">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search Tracking #, Order #, or Customer..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-md text-xs font-mono-code focus:bg-white focus:outline-hidden"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-slate-400 text-xs shrink-0">Carrier:</span>
          <select
            value={carrierFilter}
            onChange={e => setCarrierFilter(e.target.value)}
            className="p-1.5 bg-slate-50 border border-slate-200 rounded-md text-xs font-medium cursor-pointer"
          >
            <option value="All">All Carriers</option>
            <option value="FedEx Express">FedEx Express</option>
            <option value="DHL Worldwide">DHL Worldwide</option>
            <option value="Metro Fleet Fast">Metro Fleet Fast</option>
          </select>
        </div>
      </div>

      {/* Dispatch Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 text-[10px] font-bold uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4">Order ID & Customer</th>
                <th className="py-3 px-4">Box & Weight</th>
                <th className="py-3 px-4">Carrier & Tracking</th>
                <th className="py-3 px-4">QC Inspection</th>
                <th className="py-3 px-4">Dispatch Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPackages.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400 text-xs">
                    No packages currently staged in dispatch bay.
                  </td>
                </tr>
              ) : (
                filteredPackages.map(pkg => {
                  const isDispatched = pkg.dispatchStatus === 'Dispatched';
                  const isReady = pkg.dispatchStatus === 'Ready for Dispatch';

                  return (
                    <tr key={pkg.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-mono-code font-bold text-slate-900">{pkg.orderNumber}</div>
                        <div className="text-slate-600 text-[11px]">{pkg.customerName}</div>
                        <div className="text-[10px] text-slate-400 truncate max-w-xs">{pkg.shippingAddress}</div>
                      </td>

                      <td className="py-3.5 px-4 font-mono-code">
                        <div className="font-semibold text-slate-800">{pkg.boxType}</div>
                        <div className="text-[11px] text-slate-500">{pkg.itemCount} items · {pkg.weightKg} kg</div>
                      </td>

                      <td className="py-3.5 px-4 font-mono-code">
                        <div className="font-bold text-slate-900">{pkg.carrier}</div>
                        <div className="text-[11px] text-slate-500 flex items-center gap-1">
                          <Barcode className="w-3.5 h-3.5 text-slate-400" />
                          <span>{pkg.trackingNumber}</span>
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="text-slate-800 text-[11px] font-medium flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                          <span>{pkg.qcPassedBy}</span>
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono-code">{pkg.qcTimestamp}</div>
                      </td>

                      <td className="py-3.5 px-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          isDispatched ? 'bg-emerald-100 text-emerald-800' :
                          isReady ? 'bg-amber-100 text-amber-900 border border-amber-300' :
                          'bg-slate-100 text-slate-700'
                        }`}>
                          {pkg.dispatchStatus}
                        </span>
                        {pkg.dispatchTime && (
                          <div className="text-[10px] text-slate-400 font-mono-code mt-0.5">
                            At {pkg.dispatchTime}
                          </div>
                        )}
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        {isReady ? (
                          <button
                            onClick={() => dispatchOrder(pkg.id)}
                            className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded text-xs font-semibold flex items-center gap-1.5 ml-auto shadow-xs cursor-pointer"
                          >
                            <Send className="w-3 h-3 text-amber-400" />
                            <span>Confirm Dispatch</span>
                          </button>
                        ) : isDispatched ? (
                          <span className="text-emerald-700 font-semibold text-[11px] flex items-center gap-1 justify-end">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>On Truck</span>
                          </span>
                        ) : (
                          <span className="text-slate-400 text-[11px]">Awaiting QC</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
