export type OrderPriority = 'Critical' | 'High' | 'Medium' | 'Low';

export type OrderStatus =
  | 'Created'
  | 'Allocated'
  | 'Picking'
  | 'Packing'
  | 'Quality Check'
  | 'Ready'
  | 'Dispatched'
  | 'Exception';

export type StockStatus = 'In Stock' | 'Low Stock' | 'Out of Stock' | 'Damaged';

export type ExceptionCategory =
  | 'Stock Shortage'
  | 'Damaged Item'
  | 'Missing Item'
  | 'Wrong Item'
  | 'Order Delay'
  | 'Quality Issue';

export type ExceptionStatus = 'Open' | 'In Review' | 'Resolved' | 'Escalated';

export type UserRole = 'Warehouse Manager' | 'Zone Picker' | 'QC Specialist';

export interface ProductVariant {
  sku: string;
  color: string;
  colorHex: string;
  size: string;
  available: number;
  reserved: number;
  damaged: number;
  safetyThreshold: number;
  binLocation: string; // e.g. "A-12-B" (Zone A, Aisle 12, Bin B)
  unitCost: number;
  retailPrice: number;
}

export interface FashionProduct {
  id: string;
  name: string;
  category: 'T-Shirts' | 'Jeans & Denim' | 'Hoodies & Sweats' | 'Shirts' | 'Dresses' | 'Outerwear';
  brand: string;
  baseSku: string;
  description: string;
  imageUrl: string;
  material: string;
  availableColors: string[];
  availableSizes: string[];
  variants: ProductVariant[];
}

export interface OrderItem {
  id: string;
  sku: string;
  productId: string;
  productName: string;
  color: string;
  colorHex: string;
  size: string;
  quantity: number;
  allocatedQuantity: number;
  pickedQuantity: number;
  packedQuantity: number;
  binLocation: string;
  unitPrice: number;
  imageUrl: string;
}

export interface Order {
  id: string;
  orderNumber: string; // e.g. ORD-1024
  customerName: string;
  customerEmail: string;
  customerType: 'VIP Retail' | 'Express Consumer' | 'Standard Online' | 'B2B Wholesale';
  shippingAddress: string;
  items: OrderItem[];
  priority: OrderPriority;
  orderDate: string;
  slaTarget: string; // ISO timestamp
  slaMinutesRemaining: number;
  slaRiskLevel: 'Safe' | 'At Risk' | 'Breached';
  status: OrderStatus;
  totalAmount: number;
  assignedPicker?: string;
  assignedPacker?: string;
  trackingNumber?: string;
  carrier?: string;
  notes?: string;
  smartDecision?: {
    shortageDetected: boolean;
    requiredQty: number;
    availableQty: number;
    recommendation: string;
    actionTaken?: string;
  };
}

export interface SmartRecommendation {
  id: string;
  category: 'Shortage' | 'Workload' | 'Reorder' | 'SLA_Risk' | 'Route_Optimization';
  title: string;
  problem: string;
  reason: string;
  impact: string;
  recommendedAction: string;
  actionType: 'reallocate_workers' | 'reorder_stock' | 'prioritize_order' | 'substitute_sku' | 'split_shipment';
  status: 'pending' | 'applied' | 'dismissed';
  timestamp: string;
  affectedOrderId?: string;
  affectedSku?: string;
  targetZone?: string;
}

export interface PickingRouteStep {
  stepNumber: number;
  binLocation: string;
  zone: string;
  aisle: string;
  bin: string;
  sku: string;
  productName: string;
  color: string;
  colorHex: string;
  size: string;
  quantity: number;
  orderId: string;
  orderNumber: string;
  status: 'pending' | 'picked' | 'missing' | 'damaged';
  pickedAt?: string;
}

export interface PickingBatch {
  id: string;
  batchNumber: string;
  zone: string;
  assignedPicker: string;
  orderIds: string[];
  totalItems: number;
  pickedItems: number;
  status: 'In Progress' | 'Completed' | 'Pending';
  steps: PickingRouteStep[];
  estimatedDistanceMeters: number;
  estimatedTimeMinutes: number;
  timeSavedMinutes: number;
}

export interface ExceptionRecord {
  id: string;
  exceptionNumber: string; // e.g. EXP-301
  category: ExceptionCategory;
  orderId?: string;
  orderNumber?: string;
  sku?: string;
  productName?: string;
  color?: string;
  size?: string;
  problem: string;
  impact: string;
  recommendedAction: string;
  status: ExceptionStatus;
  reportedBy: string;
  reportedAt: string;
  resolvedAt?: string;
  resolutionNotes?: string;
}

export interface DispatchPackage {
  id: string;
  orderId: string;
  orderNumber: string;
  customerName: string;
  shippingAddress: string;
  carrier: 'FedEx Express' | 'DHL Worldwide' | 'UPS Standard' | 'Metro Fleet Fast';
  trackingNumber: string;
  boxType: 'Box A (Garment Flat)' | 'Box B (Apparel Medium)' | 'Poly-Mailer Tough';
  itemCount: number;
  weightKg: number;
  qcPassedBy: string;
  qcTimestamp: string;
  dispatchStatus: 'Ready for QC' | 'Quality Checked' | 'Packed' | 'Ready for Dispatch' | 'Dispatched';
  dispatchTime?: string;
}

export interface WarehouseMetrics {
  healthScore: number;
  healthLabel: 'Healthy' | 'Moderate Attention' | 'Critical SLA Risk';
  breakdown: {
    inventoryHealth: number;
    fulfillmentRate: number;
    pickingEfficiency: number;
    stockAvailability: number;
    slaPerformance: number;
  };
  todayOperations: {
    ordersReceived: number;
    ordersPicked: number;
    ordersPacked: number;
    ordersDispatched: number;
  };
  kpis: {
    totalOrders: number;
    pendingOrders: number;
    lowStockItemsCount: number;
    ordersAtRiskCount: number;
    readyToDispatchCount: number;
  };
  bottlenecks: {
    picking: number; // percentage
    packing: number;
    inventory: number;
    dispatch: number;
  };
}
