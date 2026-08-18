import React, { useState } from 'react';
import {
  AlertTriangle,
  AlertOctagon,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldAlert,
  Layers,
  RotateCcw,
  Check
} from 'lucide-react';
import { useWarehouse } from '../../context/WarehouseContext';
import { ExceptionCategory, ExceptionStatus } from '../../types';

export const ExceptionsView: React.FC = () => {
  const {
    exceptions,
    resolveException,
    escalateException,
    setSelectedOrderId,
    addToast
  } = useWarehouse();

  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [resolutionInput, setResolutionInput] = useState<{ [id: string]: string }>({});

  const categories: Array<ExceptionCategory | 'All'> = [
    'All',
    'Stock Shortage',
    'Damaged Item',
    'Missing Item',
    'Order Delay',
    'Quality Issue'
  ];

  const filteredExceptions = exceptions.filter(exp => {
    const matchesCategory = categoryFilter === 'All' || exp.category === categoryFilter;
    const matchesStatus = statusFilter === 'All' || exp.status === statusFilter;
    return matchesCategory && matchesStatus;
  });

  const handleQuickResolve = (id: string, defaultAction: string) => {
    const text = resolutionInput[id] || defaultAction;
    resolveException(id, text);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 tracking-tight">Exception Triage & Resolution Center</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Identify inventory anomalies, damaged garment quarantines, and SLA risk mitigation workflows.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-red-50 text-red-700 border border-red-200 rounded-lg text-xs font-bold font-mono-code">
            {exceptions.filter(e => e.status !== 'Resolved').length} Active Exceptions
          </span>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
        {categories.map(cat => {
          const isSelected = categoryFilter === cat;
          const count = cat === 'All'
            ? exceptions.length
            : exceptions.filter(e => e.category === cat).length;

          return (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-md font-medium transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer ${
                isSelected
                  ? 'bg-slate-900 text-white font-semibold'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <span>{cat}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono-code ${
                isSelected ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-700'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Exceptions Feed */}
      <div className="space-y-4">
        {filteredExceptions.length === 0 ? (
          <div className="bg-white p-12 text-center rounded-xl border border-slate-200 text-slate-400 text-xs">
            <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2 opacity-80" />
            No exceptions found matching current filter. All operations smooth.
          </div>
        ) : (
          filteredExceptions.map(exp => {
            const isOpen = exp.status === 'Open';
            const isResolved = exp.status === 'Resolved';
            const isEscalated = exp.status === 'Escalated';

            return (
              <div
                key={exp.id}
                className={`bg-white rounded-xl border shadow-xs p-5 transition-all ${
                  isResolved ? 'border-slate-200 opacity-75' :
                  isEscalated ? 'border-red-300 bg-red-50/20' :
                  'border-amber-200'
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  {/* Left Metadata & Problem */}
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2.5">
                      <span className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded ${
                        exp.category === 'Stock Shortage' ? 'bg-red-100 text-red-800' :
                        exp.category === 'Damaged Item' ? 'bg-amber-100 text-amber-800' :
                        exp.category === 'Order Delay' ? 'bg-purple-100 text-purple-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {exp.category}
                      </span>
                      <span className="font-mono-code font-bold text-slate-900 text-xs">{exp.exceptionNumber}</span>
                      {exp.orderNumber && (
                        <span className="text-slate-500 text-xs">
                          · Linked to Order: <strong className="font-mono-code text-slate-800">{exp.orderNumber}</strong>
                        </span>
                      )}
                      <span className="text-[11px] text-slate-400">· Reported at {exp.reportedAt}</span>
                    </div>

                    <div className="text-sm font-bold text-slate-900">{exp.problem}</div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-200">
                      <div>
                        <span className="font-bold text-slate-800 block mb-0.5">Impact Assessment:</span>
                        <span>{exp.impact}</span>
                      </div>
                      <div>
                        <span className="font-bold text-slate-800 block mb-0.5">Recommended Resolution:</span>
                        <span className="text-slate-900 font-medium">{exp.recommendedAction}</span>
                      </div>
                    </div>

                    {isResolved && exp.resolutionNotes && (
                      <div className="text-xs text-emerald-800 bg-emerald-50 p-2.5 rounded border border-emerald-200 flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span><strong>Resolved at {exp.resolvedAt}:</strong> {exp.resolutionNotes}</span>
                      </div>
                    )}
                  </div>

                  {/* Right Status Badge & Actions */}
                  <div className="flex flex-col items-end gap-3 shrink-0">
                    <span className={`px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wider ${
                      isResolved ? 'bg-emerald-100 text-emerald-800' :
                      isEscalated ? 'bg-red-600 text-white animate-pulse' :
                      'bg-amber-100 text-amber-800'
                    }`}>
                      {exp.status}
                    </span>

                    {!isResolved && (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => escalateException(exp.id)}
                          className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-xs font-medium cursor-pointer"
                        >
                          Escalate
                        </button>

                        <button
                          onClick={() => handleQuickResolve(exp.id, exp.recommendedAction)}
                          className="px-4 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded text-xs font-semibold flex items-center gap-1.5 shadow-xs cursor-pointer"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                          <span>Apply Resolution</span>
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
  );
};
