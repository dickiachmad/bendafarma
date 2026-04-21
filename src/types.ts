/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type MedicineCategory = 'Tablet' | 'Sirup' | 'Kapsul' | 'Salep' | 'Injeksi' | 'Lainnya';

export interface Medicine {
  id: string;
  name: string;
  category: MedicineCategory;
  stock: number;
  minStock: number;
  unit: string;
  price: number;
  expiryDate: string;
  lastUpdated: string;
}

export interface StockTransaction {
  id: string;
  medicineId: string;
  medicineName: string;
  type: 'IN' | 'OUT';
  quantity: number;
  date: string;
  ref: string; // e.g., Invoice number or sale ID
}

export const CATEGORIES: MedicineCategory[] = ['Tablet', 'Sirup', 'Kapsul', 'Salep', 'Injeksi', 'Lainnya'];
