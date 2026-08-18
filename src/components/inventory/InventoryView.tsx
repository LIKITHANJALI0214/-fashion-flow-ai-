import React, { useState } from 'react';
import {
  Layers,
  Search,
  Filter,
  AlertTriangle,
  Grid,
  Plus,
  RefreshCw,
  Eye,
  CheckCircle2,
  Package,
  MapPin,
  Sparkles
} from 'lucide-react';
import { useWarehouse } from '../../context/WarehouseContext';
import { ProductMatrixModal } from './ProductMatrixModal';

export const InventoryView: React.FC = () => {
  const {
    products,
    selectedProductId,
    setSelectedProductId,
    updateVariantStock,
    reorderVariant,
    addToast
  } = useWarehouse();

  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [stockStatusFilter, setStockStatusFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Flatten all variants with their parent product info
  const allVariants = products.flatMap(product =>
    product.variants.map(variant => ({
      ...variant,
      productId: product.id,
      productName: product.name,
      category: product.category,
      brand: product.brand,
      imageUrl: product.imageUrl
    }))
  );

  // Compute summary stats
  const totalSkus = allVariants.length;
  const totalAvailable = allVariants.reduce((s, v) => s + v.available, 0);
  const totalReserved = allVariants.reduce((s, v) => s + v.reserved, 0);
  const totalDamaged = allVariants.reduce((s, v) => s + v.damaged, 0);
  const lowStockSkus = allVariants.filter(v => v.available <= v.safetyThreshold).length;

  const filteredVariants = allVariants.filter(item => {
    const matchesCategory = categoryFilter === 'All' || item.category === categoryFilter;
    const isLow = item.available <= item.safetyThreshold && item.available > 0;
    const isOut = item.available === 0;
    const isDamaged = item.damaged > 0;
    const isInStock = item.available > item.safetyThreshold;

    let matchesStatus = true;
    if (stockStatusFilter === 'Low Stock') matchesStatus = isLow;
    if (stockStatusFilter === 'Out of Stock') matchesStatus = isOut;
    if (stockStatusFilter === 'Damaged') matchesStatus = isDamaged;
    if (stockStatusFilter === 'In Stock') matchesStatus = isInStock;

    const matchesSearch =
      item.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.color.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.binLocation.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesStatus && matchesSearch;
  });

  const categories = ['All', 'T-Shirts', 'Jeans & Denim', 'Hoodies & Sweats', 'Shirts', 'Dresses'];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 tracking-tight">Fashion Inventory & SKU Matrix</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Multi-dimensional garment tracking by Category, Color, Size, and Warehouse Bin.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setSelectedProductId(products[0]?.id || null)}
            className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
          >
            <Grid className="w-4 h-4 text-amber-400" />
            <span>Open Size × Color Matrix</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-500">Total Active SKUs</span>
          <div className="text-xl font-bold text-slate-900 font-mono-code mt-1">{totalSkus}</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Across {products.length} fashion lines</div>
        </div>

        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-500">Available Garments</span>
          <div className="text-xl font-bold text-slate-900 font-mono-code mt-1">{totalAvailable}</div>
          <div className="text-[10px] text-emerald-600 font-medium mt-0.5">Ready for picking</div>
        </div>

        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-[11px] font-semibold text-amber-700">Reserved in Orders</span>
          <div className="text-xl font-bold text-amber-700 font-mono-code mt-1">{totalReserved}</div>
          <div className="text-[10px] text-slate-500 mt-0.5">Allocated in active waves</div>
        </div>

        <div className="bg-white p-3.5 rounded-xl border border-red-200 shadow-xs">
          <span className="text-[11px] font-semibold text-red-700">Quarantine Damaged</span>
          <div className="text-xl font-bold text-red-600 font-mono-code mt-1">{totalDamaged}</div>
          <div className="text-[10px] text-red-600 mt-0.5">Defects in Bay Q-01</div>
        </div>

        <div className="bg-white p-3.5 rounded-xl border border-amber-200 shadow-xs">
          <span className="text-[11px] font-semibold text-amber-800">Low Stock SKUs</span>
          <div className="text-xl font-bold text-amber-800 font-mono-code mt-1">{lowStockSkus}</div>
          <div className="text-[10px] text-amber-700 mt-0.5">Below safety thresholds</div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-3">
        {/* Category Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 text-xs">
          {categories.map(cat => {
            const isSelected = categoryFilter === cat;
            const count = cat === 'All'
              ? allVariants.length
              : allVariants.filter(v => v.category === cat).length;

            return (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-md font-medium transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900 text-white font-semibold'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <span>{cat}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono-code ${
                  isSelected ? 'bg-slate-800 text-white' : 'bg-slate-200 text-slate-700'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Secondary Filters */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-slate-100 text-xs">
          <div className="relative w-full sm:w-80">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by Product Name, SKU, Color, or Bin (e.g. A-12-B)..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-md text-xs focus:bg-white focus:outline-hidden font-mono-code"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-slate-400 text-xs shrink-0">Stock State:</span>
            <select
              value={stockStatusFilter}
              onChange={e => setStockStatusFilter(e.target.value)}
              className="p-1.5 bg-slate-50 border border-slate-200 rounded-md text-xs font-medium cursor-pointer"
            >
              <option value="All">All Stock Levels</option>
              <option value="Low Stock">⚠️ Low Stock Only</option>
              <option value="In Stock">In Stock Healthy</option>
              <option value="Damaged">Damaged / Quarantine</option>
            </select>
          </div>
        </div>
      </div>

      {/* Fashion Products & Variants Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 text-[10px] font-bold uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4">Garment Line</th>
                <th className="py-3 px-4">SKU & Bin</th>
                <th className="py-3 px-4">Color & Size</th>
                <th className="py-3 px-4 text-center">Available</th>
                <th className="py-3 px-4 text-center">Reserved</th>
                <th className="py-3 px-4 text-center">Damaged</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Quick Stock Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredVariants.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-400 text-xs">
                    No garments matching filter criteria.
                  </td>
                </tr>
              ) : (
                filteredVariants.map(variant => {
                  const isCriticallyLow = variant.available <= 5;
                  const isLow = variant.available > 5 && variant.available <= variant.safetyThreshold;

                  return (
                    <tr
                      key={variant.sku}
                      className="hover:bg-slate-50/80 transition-colors group cursor-pointer"
                      onClick={() => setSelectedProductId(variant.productId)}
                    >
                      {/* Garment Line */}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2.5">
                          <img
                            src={variant.imageUrl}
                            alt={variant.productName}
                            className="w-8 h-8 rounded object-cover border border-slate-200 shrink-0"
                          />
                          <div>
                            <div className="font-semibold text-slate-900">{variant.productName}</div>
                            <div className="text-[10px] text-slate-400">{variant.category} · {variant.brand}</div>
                          </div>
                        </div>
                      </td>

                      {/* SKU & Bin */}
                      <td className="py-3 px-4 font-mono-code">
                        <div className="font-bold text-slate-800 text-[11px]">{variant.sku}</div>
                        <div className="text-[10px] text-slate-500 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-slate-400" />
                          <span>Bin {variant.binLocation}</span>
                        </div>
                      </td>

                      {/* Color & Size */}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <span
                            className="w-3 h-3 rounded-full border border-slate-300 shrink-0 shadow-2xs"
                            style={{ backgroundColor: variant.colorHex }}
                            title={variant.color}
                          />
                          <span className="text-slate-800 font-medium">{variant.color}</span>
                          <span className="px-1.5 py-0.2 bg-slate-100 text-slate-800 font-mono-code font-bold rounded text-[10px]">
                            {variant.size}
                          </span>
                        </div>
                      </td>

                      {/* Available */}
                      <td className="py-3 px-4 text-center font-mono-code">
                        <span className={`text-sm font-bold ${
                          isCriticallyLow ? 'text-red-600' : isLow ? 'text-amber-800' : 'text-slate-900'
                        }`}>
                          {variant.available}
                        </span>
                        <div className="text-[9px] text-slate-400">Min: {variant.safetyThreshold}</div>
                      </td>

                      {/* Reserved */}
                      <td className="py-3 px-4 text-center font-mono-code text-amber-700 font-semibold">
                        {variant.reserved}
                      </td>

                      {/* Damaged */}
                      <td className="py-3 px-4 text-center font-mono-code">
                        <span className={variant.damaged > 0 ? 'text-red-600 font-bold' : 'text-slate-400'}>
                          {variant.damaged}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold ${
                          isCriticallyLow ? 'bg-red-100 text-red-800' :
                          isLow ? 'bg-amber-100 text-amber-800' :
                          'bg-emerald-100 text-emerald-800'
                        }`}>
                          {isCriticallyLow ? '🔴 Critically Low' : isLow ? '⚠️ Low Stock' : '✔ In Stock'}
                        </span>
                      </td>

                      {/* Quick Actions */}
                      <td className="py-3 px-4 text-right" onClick={e => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => reorderVariant(variant.sku, 20)}
                            className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                            title="Generate +20 unit PO"
                          >
                            <Plus className="w-3 h-3 text-slate-600" />
                            <span>+20 Reorder</span>
                          </button>
                          <button
                            onClick={() => setSelectedProductId(variant.productId)}
                            className="p-1 text-slate-400 hover:text-slate-800 hover:bg-slate-100 rounded"
                            title="Open Full Matrix"
                          >
                            <Grid className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Product Matrix Modal */}
      {selectedProductId && (
        <ProductMatrixModal
          productId={selectedProductId}
          onClose={() => setSelectedProductId(null)}
        />
      )}
    </div>
  );
};
