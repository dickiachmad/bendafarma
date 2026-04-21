/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Medicine } from './types';

export const INITIAL_MEDICINES: Medicine[] = [
  {
    id: '1',
    name: 'Paracetamol 500mg',
    category: 'Tablet',
    stock: 150,
    minStock: 50,
    unit: 'Strip',
    price: 5000,
    expiryDate: '2026-12-31',
    lastUpdated: '2024-03-15T10:00:00Z',
  },
  {
    id: '2',
    name: 'Amoxicillin 500mg',
    category: 'Kapsul',
    stock: 80,
    minStock: 30,
    unit: 'Strip',
    price: 12000,
    expiryDate: '2025-06-20',
    lastUpdated: '2024-03-14T09:30:00Z',
  },
  {
    id: '3',
    name: 'Promag Tablet',
    category: 'Tablet',
    stock: 25,
    minStock: 40,
    unit: 'Box',
    price: 15000,
    expiryDate: '2025-08-15',
    lastUpdated: '2024-03-16T14:20:00Z',
  },
  {
    id: '4',
    name: 'OBH Combi Plus 75ml',
    category: 'Sirup',
    stock: 45,
    minStock: 20,
    unit: 'Botol',
    price: 25000,
    expiryDate: '2025-11-10',
    lastUpdated: '2024-03-12T11:45:00Z',
  },
  {
    id: '5',
    name: 'Betadine Antiseptic 30ml',
    category: 'Lainnya',
    stock: 12,
    minStock: 15,
    unit: 'Botol',
    price: 32000,
    expiryDate: '2027-01-05',
    lastUpdated: '2024-03-10T08:15:00Z',
  }
];
