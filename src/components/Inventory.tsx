/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, Filter, Plus, Edit2, Trash2, MoreVertical, Eye, Download, Package } from 'lucide-react';
import { Medicine, CATEGORIES } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface InventoryProps {
  medicines: Medicine[];
  onAdd: () => void;
  onEdit: (medicine: Medicine) => void;
  onDelete: (id: string) => void;
  onViewDetails: (medicine: Medicine) => void;
}

export const Inventory: React.FC<InventoryProps> = ({ medicines, onAdd, onEdit, onDelete, onViewDetails }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');

  const filteredMedicines = medicines.filter(med => {
    const matchesSearch = med.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || med.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Cari nama obat..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border-none rounded-2xl pl-12 pr-4 py-3 focus:ring-2 focus:ring-emerald-500 transition-all font-sans"
          />
        </div>
        
        <div className="flex gap-3">
          <div className="relative">
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="appearance-none bg-slate-50 border-none rounded-2xl px-6 py-3 pr-10 text-slate-600 font-medium cursor-pointer focus:ring-2 focus:ring-emerald-500"
            >
              <option value="All">Semua Kategori</option>
              {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
            <Filter className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
          </div>

          <button
            onClick={onAdd}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-emerald-200 active:scale-95"
          >
            <Plus className="w-5 h-5" />
            <span>Tambah Obat</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-bottom border-slate-100">
                <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest italic font-serif">Nama Obat</th>
                <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest italic font-serif">Kategori</th>
                <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest italic font-serif text-center">Stok</th>
                <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest italic font-serif">Harga</th>
                <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest italic font-serif">Kadaluwarsa</th>
                <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest italic font-serif text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              <AnimatePresence initial={false}>
                {filteredMedicines.map((med) => (
                  <motion.tr
                    key={med.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="group hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-10 rounded-full ${med.stock <= med.minStock ? 'bg-amber-500' : 'bg-emerald-500 opacity-20 group-hover:opacity-100'}`} />
                        <div>
                          <p className="font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">{med.name}</p>
                          <p className="text-xs text-slate-400 font-mono">ID: {med.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold">
                        {med.category}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <div className="inline-flex flex-col items-center">
                         <span className={`text-sm font-bold ${med.stock <= med.minStock ? 'text-amber-600' : 'text-slate-700'}`}>
                           {med.stock} {med.unit}
                         </span>
                         {med.stock <= med.minStock && (
                           <span className="text-[10px] font-bold text-amber-500 uppercase tracking-tighter">RESTOCK</span>
                         )}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="text-sm font-bold text-slate-700 whitespace-nowrap">
                        Rp {med.price.toLocaleString('id-ID')}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-slate-700">{new Date(med.expiryDate).toLocaleDateString('id-ID', { year: 'numeric', month: 'short', day: '2-digit' })}</span>
                        {new Date(med.expiryDate) < new Date(Date.now() + 90 * 24 * 60 * 60 * 1000) && (
                           <span className="text-[10px] font-bold text-red-500 uppercase">Segera Exp</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => onViewDetails(med)}
                          className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                          title="Lihat Detail"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onEdit(med)}
                          className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onDelete(med.id)}
                          className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                          title="Hapus"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
          {filteredMedicines.length === 0 && (
            <div className="p-20 text-center">
              <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                 <Package className="w-10 h-10 text-slate-200" />
              </div>
              <h3 className="text-slate-800 font-bold">Produk Tidak Ditemukan</h3>
              <p className="text-slate-500 text-sm mt-1">Coba sesuaikan kata kunci atau filter Anda.</p>
            </div>
          )}
        </div>
      </div>
      
      <div className="flex items-center justify-between text-slate-400 px-6">
         <p className="text-sm italic font-serif">Menampilkan {filteredMedicines.length} dari {medicines.length} produk</p>
         <button className="flex items-center gap-2 text-sm font-bold hover:text-emerald-600 transition-colors uppercase tracking-widest text-xs">
            Export ke Excel <Download className="w-4 h-4" />
         </button>
      </div>
    </div>
  );
};
