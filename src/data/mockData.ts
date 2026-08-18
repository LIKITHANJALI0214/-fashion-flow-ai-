import {
  FashionProduct,
  Order,
  SmartRecommendation,
  PickingBatch,
  ExceptionRecord,
  DispatchPackage,
  WarehouseMetrics
} from '../types';

export const INITIAL_PRODUCTS: FashionProduct[] = [
  {
    id: 'PROD-001',
    name: 'Classic Heavyweight T-Shirt',
    category: 'T-Shirts',
    brand: 'AURA Minimal',
    baseSku: 'TSH-CL01',
    description: '240 GSM organic combed cotton with structured ribbed collar and pre-shrunk finish.',
    imageUrl: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500&auto=format&fit=crop&q=80',
    material: '100% Organic Cotton (240 GSM)',
    availableColors: ['Black', 'White', 'Washed Navy', 'Charcoal'],
    availableSizes: ['S', 'M', 'L', 'XL'],
    variants: [
      // Black
      { sku: 'TSH-CL01-BLK-S', color: 'Black', colorHex: '#18181B', size: 'S', available: 20, reserved: 4, damaged: 0, safetyThreshold: 10, binLocation: 'A-12-A', unitCost: 8.50, retailPrice: 32.00 },
      { sku: 'TSH-CL01-BLK-M', color: 'Black', colorHex: '#18181B', size: 'M', available: 5, reserved: 7, damaged: 2, safetyThreshold: 15, binLocation: 'A-12-B', unitCost: 8.50, retailPrice: 32.00 }, // Critical Low
      { sku: 'TSH-CL01-BLK-L', color: 'Black', colorHex: '#18181B', size: 'L', available: 15, reserved: 5, damaged: 0, safetyThreshold: 10, binLocation: 'A-12-C', unitCost: 8.50, retailPrice: 32.00 },
      { sku: 'TSH-CL01-BLK-XL', color: 'Black', colorHex: '#18181B', size: 'XL', available: 8, reserved: 2, damaged: 1, safetyThreshold: 8, binLocation: 'A-12-D', unitCost: 8.50, retailPrice: 32.00 },
      // White
      { sku: 'TSH-CL01-WHT-S', color: 'White', colorHex: '#F8FAFC', size: 'S', available: 12, reserved: 2, damaged: 0, safetyThreshold: 10, binLocation: 'A-13-A', unitCost: 8.50, retailPrice: 32.00 },
      { sku: 'TSH-CL01-WHT-M', color: 'White', colorHex: '#F8FAFC', size: 'M', available: 25, reserved: 6, damaged: 0, safetyThreshold: 12, binLocation: 'A-13-B', unitCost: 8.50, retailPrice: 32.00 },
      { sku: 'TSH-CL01-WHT-L', color: 'White', colorHex: '#F8FAFC', size: 'L', available: 3, reserved: 8, damaged: 1, safetyThreshold: 10, binLocation: 'A-13-C', unitCost: 8.50, retailPrice: 32.00 }, // Low Stock
      { sku: 'TSH-CL01-WHT-XL', color: 'White', colorHex: '#F8FAFC', size: 'XL', available: 10, reserved: 3, damaged: 0, safetyThreshold: 8, binLocation: 'A-13-D', unitCost: 8.50, retailPrice: 32.00 },
      // Washed Navy
      { sku: 'TSH-CL01-NVY-S', color: 'Washed Navy', colorHex: '#1E293B', size: 'S', available: 18, reserved: 2, damaged: 0, safetyThreshold: 10, binLocation: 'A-14-A', unitCost: 8.50, retailPrice: 32.00 },
      { sku: 'TSH-CL01-NVY-M', color: 'Washed Navy', colorHex: '#1E293B', size: 'M', available: 14, reserved: 4, damaged: 0, safetyThreshold: 10, binLocation: 'A-14-B', unitCost: 8.50, retailPrice: 32.00 },
      { sku: 'TSH-CL01-NVY-L', color: 'Washed Navy', colorHex: '#1E293B', size: 'L', available: 20, reserved: 3, damaged: 0, safetyThreshold: 10, binLocation: 'A-14-C', unitCost: 8.50, retailPrice: 32.00 },
      { sku: 'TSH-CL01-NVY-XL', color: 'Washed Navy', colorHex: '#1E293B', size: 'XL', available: 6, reserved: 1, damaged: 0, safetyThreshold: 8, binLocation: 'A-14-D', unitCost: 8.50, retailPrice: 32.00 },
    ]
  },
  {
    id: 'PROD-002',
    name: 'Slim Selvedge Denim Jeans',
    category: 'Jeans & Denim',
    brand: 'Raw Stitch Co.',
    baseSku: 'JNS-SL02',
    description: '13.5oz Japanese shuttle-loom selvedge denim with copper hardware and chainstitched hem.',
    imageUrl: 'https://images.unsplash.com/photo-1542272604-780c96856592?w=500&auto=format&fit=crop&q=80',
    material: '100% Cotton Selvedge Denim',
    availableColors: ['Raw Indigo', 'Washed Blue', 'Washed Black'],
    availableSizes: ['30', '32', '34', '36'],
    variants: [
      { sku: 'JNS-SL02-IND-30', color: 'Raw Indigo', colorHex: '#1E3A8A', size: '30', available: 14, reserved: 3, damaged: 0, safetyThreshold: 8, binLocation: 'B-02-A', unitCost: 28.00, retailPrice: 98.00 },
      { sku: 'JNS-SL02-IND-32', color: 'Raw Indigo', colorHex: '#1E3A8A', size: '32', available: 22, reserved: 5, damaged: 0, safetyThreshold: 12, binLocation: 'B-02-B', unitCost: 28.00, retailPrice: 98.00 },
      { sku: 'JNS-SL02-IND-34', color: 'Raw Indigo', colorHex: '#1E3A8A', size: '34', available: 16, reserved: 4, damaged: 0, safetyThreshold: 10, binLocation: 'B-02-C', unitCost: 28.00, retailPrice: 98.00 },
      { sku: 'JNS-SL02-IND-36', color: 'Raw Indigo', colorHex: '#1E3A8A', size: '36', available: 9, reserved: 1, damaged: 0, safetyThreshold: 6, binLocation: 'B-02-D', unitCost: 28.00, retailPrice: 98.00 },
      { sku: 'JNS-SL02-BLU-32', color: 'Washed Blue', colorHex: '#38BDF8', size: '32', available: 18, reserved: 2, damaged: 0, safetyThreshold: 8, binLocation: 'B-03-B', unitCost: 29.50, retailPrice: 105.00 },
      { sku: 'JNS-SL02-BLK-32', color: 'Washed Black', colorHex: '#334155', size: '32', available: 11, reserved: 3, damaged: 1, safetyThreshold: 8, binLocation: 'B-04-A', unitCost: 29.50, retailPrice: 105.00 },
    ]
  },
  {
    id: 'PROD-003',
    name: 'French Terry Relaxed Hoodie',
    category: 'Hoodies & Sweats',
    brand: 'AURA Minimal',
    baseSku: 'HOD-FT03',
    description: '450 GSM heavyweight brushed French Terry with double-lined hood and drop shoulder cut.',
    imageUrl: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=500&auto=format&fit=crop&q=80',
    material: '100% Combed Loopback Cotton',
    availableColors: ['Beige Taupe', 'Midnight Black', 'Heather Grey'],
    availableSizes: ['S', 'M', 'L', 'XL'],
    variants: [
      { sku: 'HOD-FT03-BGE-S', color: 'Beige Taupe', colorHex: '#D6C7B2', size: 'S', available: 15, reserved: 2, damaged: 0, safetyThreshold: 8, binLocation: 'B-08-A', unitCost: 22.00, retailPrice: 85.00 },
      { sku: 'HOD-FT03-BGE-M', color: 'Beige Taupe', colorHex: '#D6C7B2', size: 'M', available: 19, reserved: 4, damaged: 0, safetyThreshold: 10, binLocation: 'B-08-B', unitCost: 22.00, retailPrice: 85.00 },
      { sku: 'HOD-FT03-BGE-L', color: 'Beige Taupe', colorHex: '#D6C7B2', size: 'L', available: 12, reserved: 2, damaged: 0, safetyThreshold: 8, binLocation: 'B-08-C', unitCost: 22.00, retailPrice: 85.00 },
      { sku: 'HOD-FT03-BLK-M', color: 'Midnight Black', colorHex: '#0F172A', size: 'M', available: 8, reserved: 6, damaged: 0, safetyThreshold: 12, binLocation: 'B-09-B', unitCost: 22.00, retailPrice: 85.00 },
      { sku: 'HOD-FT03-GRY-L', color: 'Heather Grey', colorHex: '#94A3B8', size: 'L', available: 14, reserved: 3, damaged: 0, safetyThreshold: 8, binLocation: 'B-10-C', unitCost: 22.00, retailPrice: 85.00 },
    ]
  },
  {
    id: 'PROD-004',
    name: 'Tailored Poplin Dress Shirt',
    category: 'Shirts',
    brand: 'Monarch & Co.',
    baseSku: 'SHT-TP04',
    description: '120/2 two-ply Egyptian cotton poplin with semi-spread collar and mother-of-pearl buttons.',
    imageUrl: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500&auto=format&fit=crop&q=80',
    material: '100% Egyptian Cotton Poplin',
    availableColors: ['Crisp White', 'Sky Blue', 'Black Formal'],
    availableSizes: ['S', 'M', 'L', 'XL'],
    variants: [
      { sku: 'SHT-TP04-WHT-M', color: 'Crisp White', colorHex: '#FFFFFF', size: 'M', available: 22, reserved: 5, damaged: 0, safetyThreshold: 10, binLocation: 'C-01-B', unitCost: 19.00, retailPrice: 75.00 },
      { sku: 'SHT-TP04-WHT-L', color: 'Crisp White', colorHex: '#FFFFFF', size: 'L', available: 18, reserved: 3, damaged: 0, safetyThreshold: 10, binLocation: 'C-01-C', unitCost: 19.00, retailPrice: 75.00 },
      { sku: 'SHT-TP04-BLU-M', color: 'Sky Blue', colorHex: '#BAE6FD', size: 'M', available: 14, reserved: 2, damaged: 0, safetyThreshold: 8, binLocation: 'C-02-B', unitCost: 19.00, retailPrice: 75.00 },
      { sku: 'SHT-TP04-BLK-M', color: 'Black Formal', colorHex: '#09090B', size: 'M', available: 16, reserved: 4, damaged: 0, safetyThreshold: 8, binLocation: 'C-02-D', unitCost: 19.00, retailPrice: 75.00 },
    ]
  },
  {
    id: 'PROD-005',
    name: 'Tiered Linen Summer Midi Dress',
    category: 'Dresses',
    brand: 'Sol & Atelier',
    baseSku: 'DRS-LN05',
    description: 'European washed flax linen midi dress with smocked bodice and airy tiered skirt.',
    imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&auto=format&fit=crop&q=80',
    material: '100% European Flax Linen',
    availableColors: ['Botanical Green', 'Sunset Coral', 'Crisp White'],
    availableSizes: ['XS', 'S', 'M', 'L'],
    variants: [
      { sku: 'DRS-LN05-GRN-S', color: 'Botanical Green', colorHex: '#166534', size: 'S', available: 9, reserved: 2, damaged: 0, safetyThreshold: 6, binLocation: 'C-08-A', unitCost: 32.00, retailPrice: 120.00 },
      { sku: 'DRS-LN05-GRN-M', color: 'Botanical Green', colorHex: '#166534', size: 'M', available: 12, reserved: 3, damaged: 0, safetyThreshold: 8, binLocation: 'C-08-B', unitCost: 32.00, retailPrice: 120.00 },
      { sku: 'DRS-LN05-CRL-M', color: 'Sunset Coral', colorHex: '#FB7185', size: 'M', available: 8, reserved: 1, damaged: 0, safetyThreshold: 6, binLocation: 'C-09-B', unitCost: 32.00, retailPrice: 120.00 },
    ]
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-1024',
    orderNumber: 'ORD-1024',
    customerName: 'Elena Rostova',
    customerEmail: 'elena.rostova@fashionboutique.com',
    customerType: 'VIP Retail',
    shippingAddress: '742 Evergreen Blvd, Suite 400, Chicago, IL 60611',
    priority: 'Critical',
    orderDate: '2026-08-17 08:30',
    slaTarget: '2026-08-17 11:30',
    slaMinutesRemaining: 42,
    slaRiskLevel: 'At Risk',
    status: 'Allocated',
    totalAmount: 418.00,
    assignedPicker: 'Marcus Chen (Zone A)',
    assignedPacker: 'Station #03 (Sarah K.)',
    notes: 'Urgent runway showcase dispatch. Guaranteed 2-Hour SLA.',
    items: [
      {
        id: 'ITEM-1024-1',
        sku: 'TSH-CL01-BLK-M',
        productId: 'PROD-001',
        productName: 'Classic Heavyweight T-Shirt',
        color: 'Black',
        colorHex: '#18181B',
        size: 'M',
        quantity: 10,
        allocatedQuantity: 7, // Allocated 7 out of 10 available
        pickedQuantity: 5,
        packedQuantity: 0,
        binLocation: 'A-12-B',
        unitPrice: 32.00,
        imageUrl: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'ITEM-1024-2',
        sku: 'JNS-SL02-IND-32',
        productId: 'PROD-002',
        productName: 'Slim Selvedge Denim Jeans',
        color: 'Raw Indigo',
        colorHex: '#1E3A8A',
        size: '32',
        quantity: 1,
        allocatedQuantity: 1,
        pickedQuantity: 1,
        packedQuantity: 0,
        binLocation: 'B-02-B',
        unitPrice: 98.00,
        imageUrl: 'https://images.unsplash.com/photo-1542272604-780c96856592?w=500&auto=format&fit=crop&q=80'
      }
    ],
    smartDecision: {
      shortageDetected: true,
      requiredQty: 10,
      availableQty: 7,
      recommendation: 'Allocate 7 units to this high-priority order and create an urgent replenishment purchase order for 3 shortage units from Reserve Bay R-04.',
      actionTaken: 'Allocated 7 units, PO #PO-9912 generated for 3 units.'
    }
  },
  {
    id: 'ORD-1025',
    orderNumber: 'ORD-1025',
    customerName: 'Marcus Vance',
    customerEmail: 'm.vance@studioatelier.co',
    customerType: 'Express Consumer',
    shippingAddress: '1204 Sunset Crest, Los Angeles, CA 90028',
    priority: 'High',
    orderDate: '2026-08-17 09:15',
    slaTarget: '2026-08-17 14:00',
    slaMinutesRemaining: 180,
    slaRiskLevel: 'Safe',
    status: 'Picking',
    totalAmount: 183.00,
    assignedPicker: 'David Kim (Zone B)',
    items: [
      {
        id: 'ITEM-1025-1',
        sku: 'HOD-FT03-BGE-M',
        productId: 'PROD-003',
        productName: 'French Terry Relaxed Hoodie',
        color: 'Beige Taupe',
        colorHex: '#D6C7B2',
        size: 'M',
        quantity: 1,
        allocatedQuantity: 1,
        pickedQuantity: 1,
        packedQuantity: 0,
        binLocation: 'B-08-B',
        unitPrice: 85.00,
        imageUrl: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'ITEM-1025-2',
        sku: 'JNS-SL02-IND-30',
        productId: 'PROD-002',
        productName: 'Slim Selvedge Denim Jeans',
        color: 'Raw Indigo',
        colorHex: '#1E3A8A',
        size: '30',
        quantity: 1,
        allocatedQuantity: 1,
        pickedQuantity: 0,
        packedQuantity: 0,
        binLocation: 'B-02-A',
        unitPrice: 98.00,
        imageUrl: 'https://images.unsplash.com/photo-1542272604-780c96856592?w=500&auto=format&fit=crop&q=80'
      }
    ]
  },
  {
    id: 'ORD-1026',
    orderNumber: 'ORD-1026',
    customerName: 'Sienna Miller-Hayes',
    customerEmail: 'sienna.mh@nordicretail.com',
    customerType: 'B2B Wholesale',
    shippingAddress: '450 Fifth Ave, Floor 18, New York, NY 10018',
    priority: 'Critical',
    orderDate: '2026-08-17 07:45',
    slaTarget: '2026-08-17 12:00',
    slaMinutesRemaining: 55,
    slaRiskLevel: 'At Risk',
    status: 'Packing',
    totalAmount: 640.00,
    assignedPacker: 'Station #01 (Maya Lin)',
    items: [
      {
        id: 'ITEM-1026-1',
        sku: 'TSH-CL01-WHT-M',
        productId: 'PROD-001',
        productName: 'Classic Heavyweight T-Shirt',
        color: 'White',
        colorHex: '#F8FAFC',
        size: 'M',
        quantity: 10,
        allocatedQuantity: 10,
        pickedQuantity: 10,
        packedQuantity: 10,
        binLocation: 'A-13-B',
        unitPrice: 32.00,
        imageUrl: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'ITEM-1026-2',
        sku: 'TSH-CL01-NVY-L',
        productId: 'PROD-001',
        productName: 'Classic Heavyweight T-Shirt',
        color: 'Washed Navy',
        colorHex: '#1E293B',
        size: 'L',
        quantity: 10,
        allocatedQuantity: 10,
        pickedQuantity: 10,
        packedQuantity: 10,
        binLocation: 'A-14-C',
        unitPrice: 32.00,
        imageUrl: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500&auto=format&fit=crop&q=80'
      }
    ]
  },
  {
    id: 'ORD-1027',
    orderNumber: 'ORD-1027',
    customerName: 'Alexander Wright',
    customerEmail: 'alex.wright@mensfashion.org',
    customerType: 'Standard Online',
    shippingAddress: '88 Beacon St, Boston, MA 02108',
    priority: 'Medium',
    orderDate: '2026-08-17 09:40',
    slaTarget: '2026-08-17 18:00',
    slaMinutesRemaining: 410,
    slaRiskLevel: 'Safe',
    status: 'Created',
    totalAmount: 150.00,
    items: [
      {
        id: 'ITEM-1027-1',
        sku: 'SHT-TP04-WHT-M',
        productId: 'PROD-004',
        productName: 'Tailored Poplin Dress Shirt',
        color: 'Crisp White',
        colorHex: '#FFFFFF',
        size: 'M',
        quantity: 2,
        allocatedQuantity: 0,
        pickedQuantity: 0,
        packedQuantity: 0,
        binLocation: 'C-01-B',
        unitPrice: 75.00,
        imageUrl: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500&auto=format&fit=crop&q=80'
      }
    ]
  },
  {
    id: 'ORD-1028',
    orderNumber: 'ORD-1028',
    customerName: 'Claire Dubois',
    customerEmail: 'claire.dubois@parislux.com',
    customerType: 'VIP Retail',
    shippingAddress: '310 Ocean Blvd, Miami Beach, FL 33139',
    priority: 'High',
    orderDate: '2026-08-17 08:00',
    slaTarget: '2026-08-17 13:00',
    slaMinutesRemaining: 110,
    slaRiskLevel: 'Safe',
    status: 'Quality Check',
    totalAmount: 240.00,
    assignedPacker: 'Station #02 (Carlos R.)',
    items: [
      {
        id: 'ITEM-1028-1',
        sku: 'DRS-LN05-GRN-M',
        productId: 'PROD-005',
        productName: 'Tiered Linen Summer Midi Dress',
        color: 'Botanical Green',
        colorHex: '#166534',
        size: 'M',
        quantity: 2,
        allocatedQuantity: 2,
        pickedQuantity: 2,
        packedQuantity: 2,
        binLocation: 'C-08-B',
        unitPrice: 120.00,
        imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&auto=format&fit=crop&q=80'
      }
    ]
  },
  {
    id: 'ORD-1029',
    orderNumber: 'ORD-1029',
    customerName: 'Julian Sterling',
    customerEmail: 'jsterling@capital.io',
    customerType: 'Standard Online',
    shippingAddress: '150 Post St, San Francisco, CA 94108',
    priority: 'Low',
    orderDate: '2026-08-17 06:30',
    slaTarget: '2026-08-17 17:00',
    slaMinutesRemaining: 340,
    slaRiskLevel: 'Safe',
    status: 'Ready',
    totalAmount: 183.00,
    carrier: 'FedEx Express',
    trackingNumber: 'FDX-994820194US',
    items: [
      {
        id: 'ITEM-1029-1',
        sku: 'JNS-SL02-BLK-32',
        productId: 'PROD-002',
        productName: 'Slim Selvedge Denim Jeans',
        color: 'Washed Black',
        colorHex: '#334155',
        size: '32',
        quantity: 1,
        allocatedQuantity: 1,
        pickedQuantity: 1,
        packedQuantity: 1,
        binLocation: 'B-04-A',
        unitPrice: 105.00,
        imageUrl: 'https://images.unsplash.com/photo-1542272604-780c96856592?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'ITEM-1029-2',
        sku: 'SHT-TP04-BLU-M',
        productId: 'PROD-004',
        productName: 'Tailored Poplin Dress Shirt',
        color: 'Sky Blue',
        colorHex: '#BAE6FD',
        size: 'M',
        quantity: 1,
        allocatedQuantity: 1,
        pickedQuantity: 1,
        packedQuantity: 1,
        binLocation: 'C-02-B',
        unitPrice: 78.00,
        imageUrl: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500&auto=format&fit=crop&q=80'
      }
    ]
  },
  {
    id: 'ORD-1030',
    orderNumber: 'ORD-1030',
    customerName: 'Devon Takahashi',
    customerEmail: 'd.takahashi@tokyofash.com',
    customerType: 'VIP Retail',
    shippingAddress: '220 W 57th St, New York, NY 10019',
    priority: 'Critical',
    orderDate: '2026-08-17 07:10',
    slaTarget: '2026-08-17 10:45',
    slaMinutesRemaining: -15, // Breached / Exception
    slaRiskLevel: 'Breached',
    status: 'Exception',
    totalAmount: 96.00,
    notes: 'Damaged garment detected at QC check. Re-pick required.',
    items: [
      {
        id: 'ITEM-1030-1',
        sku: 'TSH-CL01-BLK-M',
        productId: 'PROD-001',
        productName: 'Classic Heavyweight T-Shirt',
        color: 'Black',
        colorHex: '#18181B',
        size: 'M',
        quantity: 3,
        allocatedQuantity: 3,
        pickedQuantity: 3,
        packedQuantity: 0,
        binLocation: 'A-12-B',
        unitPrice: 32.00,
        imageUrl: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500&auto=format&fit=crop&q=80'
      }
    ]
  }
];

export const INITIAL_RECOMMENDATIONS: SmartRecommendation[] = [
  {
    id: 'REC-01',
    category: 'Workload',
    title: 'Reallocate 2 pickers to Zone B',
    problem: 'Picking time in Zone B (Denim & Outerwear) increased by 27% during peak hour.',
    reason: 'Zone B has 14 high-priority orders in queue while Zone C is currently at 40% idle capacity.',
    impact: 'Reduces pick queue backlog by 35 minutes and prevents 4 SLA breaches.',
    recommendedAction: 'Shift Pickers David Kim and Maya Lin from Zone C to Zone B immediately.',
    actionType: 'reallocate_workers',
    status: 'pending',
    targetZone: 'Zone B',
    timestamp: '5 mins ago'
  },
  {
    id: 'REC-02',
    category: 'Shortage',
    title: 'Urgent Reorder: Black Heavyweight T-Shirt (Size M)',
    problem: 'Black T-Shirt / M stock is critically low (5 available units left against safety threshold of 15).',
    reason: 'Order #ORD-1024 requested 10 units, leaving pending orders #ORD-1033 & #ORD-1035 unable to allocate.',
    impact: 'Prevents stockout on top selling SKU with projected revenue loss of $1,280 today.',
    recommendedAction: 'Trigger emergency purchase reorder of 50 units from primary supplier (Express 24h delivery).',
    actionType: 'reorder_stock',
    affectedSku: 'TSH-CL01-BLK-M',
    status: 'pending',
    timestamp: '12 mins ago'
  },
  {
    id: 'REC-03',
    category: 'SLA_Risk',
    title: 'Prioritize Order #ORD-1024 in Zone A Picking Queue',
    problem: 'High-priority VIP Order #ORD-1024 has only 42 minutes remaining before SLA penalty.',
    reason: 'Order contains 10 items across Zone A and Zone B. Zone A picker is currently on low-priority batch.',
    impact: 'Guarantees SLA delivery compliance and protects VIP retail account standing.',
    recommendedAction: 'Bump ORD-1024 to position #1 in Zone A wave queue with express cart assignment.',
    actionType: 'prioritize_order',
    affectedOrderId: 'ORD-1024',
    status: 'pending',
    timestamp: '18 mins ago'
  },
  {
    id: 'REC-04',
    category: 'Route_Optimization',
    title: 'Batch Pick Wave Consolidation for Aisles A-12 to A-14',
    problem: 'Individual pickers are backtracking across Aisle 12 and 14 three times per hour.',
    reason: '7 orders share overlapping SKU requests for Classic T-Shirts (Black, Navy, White).',
    impact: 'Saves 1.4 km of worker foot travel and 22 minutes per pick batch.',
    recommendedAction: 'Merge Orders #ORD-1024, #ORD-1026, #ORD-1031 into a single serpentine wave route.',
    actionType: 'split_shipment',
    status: 'pending',
    timestamp: '25 mins ago'
  }
];

export const INITIAL_PICKING_BATCHES: PickingBatch[] = [
  {
    id: 'BATCH-001',
    batchNumber: 'WAVE-A-09',
    zone: 'Zone A (T-Shirts & Tops)',
    assignedPicker: 'Marcus Chen',
    orderIds: ['ORD-1024', 'ORD-1026'],
    totalItems: 27,
    pickedItems: 18,
    status: 'In Progress',
    estimatedDistanceMeters: 340,
    estimatedTimeMinutes: 14,
    timeSavedMinutes: 8,
    steps: [
      {
        stepNumber: 1,
        binLocation: 'A-12-B',
        zone: 'Zone A',
        aisle: 'Aisle 12',
        bin: 'Bin B (Mid Shelf)',
        sku: 'TSH-CL01-BLK-M',
        productName: 'Classic Heavyweight T-Shirt',
        color: 'Black',
        colorHex: '#18181B',
        size: 'M',
        quantity: 7,
        orderId: 'ORD-1024',
        orderNumber: 'ORD-1024',
        status: 'picked',
        pickedAt: '09:42 AM'
      },
      {
        stepNumber: 2,
        binLocation: 'A-13-B',
        zone: 'Zone A',
        aisle: 'Aisle 13',
        bin: 'Bin B (Mid Shelf)',
        sku: 'TSH-CL01-WHT-M',
        productName: 'Classic Heavyweight T-Shirt',
        color: 'White',
        colorHex: '#F8FAFC',
        size: 'M',
        quantity: 10,
        orderId: 'ORD-1026',
        orderNumber: 'ORD-1026',
        status: 'picked',
        pickedAt: '09:48 AM'
      },
      {
        stepNumber: 3,
        binLocation: 'A-14-C',
        zone: 'Zone A',
        aisle: 'Aisle 14',
        bin: 'Bin C (Lower Shelf)',
        sku: 'TSH-CL01-NVY-L',
        productName: 'Classic Heavyweight T-Shirt',
        color: 'Washed Navy',
        colorHex: '#1E293B',
        size: 'L',
        quantity: 10,
        orderId: 'ORD-1026',
        orderNumber: 'ORD-1026',
        status: 'pending'
      }
    ]
  },
  {
    id: 'BATCH-002',
    batchNumber: 'WAVE-B-04',
    zone: 'Zone B (Denim & Bottoms)',
    assignedPicker: 'David Kim',
    orderIds: ['ORD-1024', 'ORD-1025'],
    totalItems: 3,
    pickedItems: 1,
    status: 'In Progress',
    estimatedDistanceMeters: 180,
    estimatedTimeMinutes: 7,
    timeSavedMinutes: 4,
    steps: [
      {
        stepNumber: 1,
        binLocation: 'B-02-B',
        zone: 'Zone B',
        aisle: 'Aisle 02',
        bin: 'Bin B',
        sku: 'JNS-SL02-IND-32',
        productName: 'Slim Selvedge Denim Jeans',
        color: 'Raw Indigo',
        colorHex: '#1E3A8A',
        size: '32',
        quantity: 1,
        orderId: 'ORD-1024',
        orderNumber: 'ORD-1024',
        status: 'picked',
        pickedAt: '09:51 AM'
      },
      {
        stepNumber: 2,
        binLocation: 'B-02-A',
        zone: 'Zone B',
        aisle: 'Aisle 02',
        bin: 'Bin A',
        sku: 'JNS-SL02-IND-30',
        productName: 'Slim Selvedge Denim Jeans',
        color: 'Raw Indigo',
        colorHex: '#1E3A8A',
        size: '30',
        quantity: 1,
        orderId: 'ORD-1025',
        orderNumber: 'ORD-1025',
        status: 'pending'
      },
      {
        stepNumber: 3,
        binLocation: 'B-08-B',
        zone: 'Zone B',
        aisle: 'Aisle 08',
        bin: 'Bin B',
        sku: 'HOD-FT03-BGE-M',
        productName: 'French Terry Relaxed Hoodie',
        color: 'Beige Taupe',
        colorHex: '#D6C7B2',
        size: 'M',
        quantity: 1,
        orderId: 'ORD-1025',
        orderNumber: 'ORD-1025',
        status: 'pending'
      }
    ]
  }
];

export const INITIAL_EXCEPTIONS: ExceptionRecord[] = [
  {
    id: 'EXP-301',
    exceptionNumber: 'EXP-301',
    category: 'Stock Shortage',
    orderId: 'ORD-1024',
    orderNumber: 'ORD-1024',
    sku: 'TSH-CL01-BLK-M',
    productName: 'Classic Heavyweight T-Shirt (Black, Size M)',
    color: 'Black',
    size: 'M',
    problem: 'Order requested 10 units; only 7 available in active pick bins.',
    impact: '3 units unfulfilled on VIP order with SLA deadline in 42 minutes.',
    recommendedAction: 'Allocate 7 available units and generate instant replenishment pull from Reserve Bay R-04.',
    status: 'In Review',
    reportedBy: 'Smart Allocation Engine',
    reportedAt: '2026-08-17 08:35 AM'
  },
  {
    id: 'EXP-302',
    exceptionNumber: 'EXP-302',
    category: 'Damaged Item',
    orderId: 'ORD-1030',
    orderNumber: 'ORD-1030',
    sku: 'TSH-CL01-BLK-M',
    productName: 'Classic Heavyweight T-Shirt (Black, Size M)',
    color: 'Black',
    size: 'M',
    problem: '2 units in bin A-12-B discovered with snagged fabric seams during pick.',
    impact: 'Inventory adjusted to damaged quarantine; pick task delayed.',
    recommendedAction: 'Quarantine 2 units, adjust damaged count, re-route pick to secondary bin A-12-C.',
    status: 'Open',
    reportedBy: 'Marcus Chen (Zone A Picker)',
    reportedAt: '2026-08-17 09:12 AM'
  },
  {
    id: 'EXP-303',
    exceptionNumber: 'EXP-303',
    category: 'Order Delay',
    orderId: 'ORD-1030',
    orderNumber: 'ORD-1030',
    problem: 'Order SLA missed by 15 minutes due to damaged garment replacement cycle.',
    impact: 'Customer notified of 30-min courier reschedule window.',
    recommendedAction: 'Upgrade shipping service to FedEx Priority Overnight at company expense.',
    status: 'Escalated',
    reportedBy: 'SLA Monitor Bot',
    reportedAt: '2026-08-17 10:45 AM'
  },
  {
    id: 'EXP-304',
    exceptionNumber: 'EXP-304',
    category: 'Missing Item',
    sku: 'JNS-SL02-BLK-32',
    productName: 'Slim Selvedge Denim (Black, Size 32)',
    color: 'Washed Black',
    size: '32',
    problem: 'Physical count in Bin B-04-A is 10 units, but WMS system shows 11.',
    impact: '1 unit discrepancy variance flagged for cycle count audit.',
    recommendedAction: 'Trigger Zone B cycle count audit and adjust inventory ledger -1.',
    status: 'Open',
    reportedBy: 'David Kim (Picker)',
    reportedAt: '2026-08-17 09:55 AM'
  }
];

export const INITIAL_DISPATCH_PACKAGES: DispatchPackage[] = [
  {
    id: 'DSP-801',
    orderId: 'ORD-1029',
    orderNumber: 'ORD-1029',
    customerName: 'Julian Sterling',
    shippingAddress: '150 Post St, San Francisco, CA 94108',
    carrier: 'FedEx Express',
    trackingNumber: 'FDX-994820194US',
    boxType: 'Box B (Apparel Medium)',
    itemCount: 2,
    weightKg: 1.45,
    qcPassedBy: 'QC Tech Sarah Lin (Station 2)',
    qcTimestamp: '2026-08-17 09:50 AM',
    dispatchStatus: 'Ready for Dispatch'
  },
  {
    id: 'DSP-802',
    orderId: 'ORD-1028',
    orderNumber: 'ORD-1028',
    customerName: 'Claire Dubois',
    shippingAddress: '310 Ocean Blvd, Miami Beach, FL 33139',
    carrier: 'DHL Worldwide',
    trackingNumber: 'DHL-847291039US',
    boxType: 'Box A (Garment Flat)',
    itemCount: 2,
    weightKg: 1.10,
    qcPassedBy: 'QC Lead Alex Ross',
    qcTimestamp: '2026-08-17 09:58 AM',
    dispatchStatus: 'Quality Checked'
  },
  {
    id: 'DSP-803',
    orderId: 'ORD-1026',
    orderNumber: 'ORD-1026',
    customerName: 'Sienna Miller-Hayes',
    shippingAddress: '450 Fifth Ave, New York, NY 10018',
    carrier: 'Metro Fleet Fast',
    trackingNumber: 'MTR-1029384NY',
    boxType: 'Box B (Apparel Medium)',
    itemCount: 20,
    weightKg: 6.80,
    qcPassedBy: 'Pending QC Sign-off',
    qcTimestamp: 'In Packing',
    dispatchStatus: 'Packed'
  }
];

export const INITIAL_METRICS: WarehouseMetrics = {
  healthScore: 87,
  healthLabel: 'Healthy',
  breakdown: {
    inventoryHealth: 91,
    fulfillmentRate: 94,
    pickingEfficiency: 82,
    stockAvailability: 85,
    slaPerformance: 88
  },
  todayOperations: {
    ordersReceived: 148,
    ordersPicked: 112,
    ordersPacked: 96,
    ordersDispatched: 84
  },
  kpis: {
    totalOrders: 148,
    pendingOrders: 28,
    lowStockItemsCount: 4,
    ordersAtRiskCount: 2,
    readyToDispatchCount: 14
  },
  bottlenecks: {
    picking: 42,
    packing: 21,
    inventory: 18,
    dispatch: 12
  }
};
