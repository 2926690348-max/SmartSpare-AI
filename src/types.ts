/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SparePart {
  id: string;
  name: string;
  category: string;
  spec: string;
  basePrice: number;
  unit: string;
  currentStock: number;
  minSafetyStock: number;
  leadTimeDays: number;
  inTransitQty: number;
  lastVendor: string;
}

export interface Equipment {
  id: string;
  name: string;
  code: string;
  dept: string;
  status: 'normal' | 'warning' | 'critical';
  installDate: string;
  ageYears: number;
  accumulateMaintenanceCount: number;
  accumulateMaintenanceCost: number;
  futureMaintenanceCostEstimate: number;
  healthScore: number;
  activeAlertsCount: number;
  image?: string;
}

export interface ProcurementSuggestion {
  id: string;
  partId: string;
  partName: string;
  spec: string;
  category: string;
  qty: number;
  unit: string;
  unitPrice: number;
  totalAmount: number;
  recommendedVendor: string;
  urgency: 'high' | 'medium' | 'low';
  recommendedDate: string;
  predictedReason: string;
  status: 'draft' | 'approved' | 'rejected';
}

export interface MaintenanceLog {
  id: string;
  equipmentId: string;
  date: string;
  faultDescription: string;
  sparesUsed: {
    partId: string;
    partName: string;
    qty: number;
    cost: number;
  }[];
  serviceCost: number;
  operatorName: string;
  workOrderId: string;
}

export interface ActiveAlert {
  id: string;
  type: 'stock' | 'device' | 'cost';
  severity: 'high' | 'medium' | 'info';
  title: string;
  message: string;
  date: string;
  solved: boolean;
  targetId?: string; // Equipment ID or Part ID
}

export type ViewType = 'dashboard' | 'procurement' | 'cost' | 'consulting' | 'simulator';

export interface UserRole {
  id: string;
  name: string;
  title: string;
  dept: string;
  responsibilities: string[];
}
