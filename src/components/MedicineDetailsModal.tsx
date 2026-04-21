/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, Calendar, Tag, Package, DollarSign, History, AlertCircle } from 'lucide-react';
import { Medicine, StockTransaction } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface MedicineDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  medicine: Medicine | null;
  transactions: StockTransaction[];
}

export const MedicineDetailsModal: React.FC<MedicineDetailsModalProps> = ({ isOpen, onClose, medicine, transactions }) => {
  if (!medicine) return null;

  const medicineTransactions = transactions.filter(t => t.medicineId === medicine.id);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-[60] p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-white w-full max-w-3xl rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            <div className="p-8 pb-6 flex justify-between items-start border-b border-slate-50 sticky top-0 bg-white z-10">
              <div>
                <div className="flex items-center gap-3 mb-2">
                   <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-black uppercase tracking-widest">
                     Detail Produk
                   </span>
                   {medicine.stock <= medicine.minStock && (
                     <span className="px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-black uppercase tracking-widest flex items-center gap-1">
                       <AlertCircle className="w-3 h-3" /> Stok Rendah
                     </span>
                   )}
                </div>
                <h2 className="text-3xl font-bold text-slate-800 leading-tight">
                  {medicine.name}
                </h2>
                <p className="text-slate-400 font-mono text-sm mt-1">ID: {medicine.id}</p>
              </div>
              <button
                onClick={onClose}
                className="p-3 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-10">
              {/* Info Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block px-1">Kategori</span>
                  <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-2xl">
                    <Tag className="w-4 h-4 text-emerald-600" />
                    <span className="font-bold text-slate-800 text-sm">{medicine.category}</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block px-1">Stok Saat Ini</span>
                  <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-2xl">
                    <Package className="w-4 h-4 text-emerald-600" />
                    <span className="font-bold text-slate-800 text-sm">{medicine.stock} {medicine.unit}</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block px-1">Harga Jual</span>
                  <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-2xl">
                    <DollarSign className="w-4 h-4 text-emerald-600" />
                    <span className="font-bold text-slate-800 text-sm">Rp {medicine.price.toLocaleString('id-ID')}</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block px-1">Kadaluwarsa</span>
                  <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-2xl">
                    <Calendar className="w-4 h-4 text-emerald-600" />
                    <span className="font-bold text-slate-800 text-sm">
                      {new Date(medicine.expiryDate).toLocaleDateString('id-ID', { year: 'numeric', month: 'short', day: '2-digit' })}
                    </span>
                  </div>
                </div>
              </div>

              {/* History Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                    <History className="w-5 h-5 text-emerald-600" />
                    Riwayat Mutasi Terakhir
                  </h3>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest italic">{medicineTransactions.length} Transaksi Terdeteksi</span>
                </div>
                
                <div className="space-y-3">
                  {medicineTransactions.length === 0 ? (
                    <div className="bg-slate-50 rounded-2xl p-6 text-center text-slate-400 italic text-sm">
                      Belum ada riwayat transaksi untuk obat ini.
                    </div>
                  ) : (
                    [...medicineTransactions].reverse().slice(0, 5).map((trx) => (
                      <div key={trx.id} className="flex items-center justify-between p-4 bg-slate-50/50 rounded-2xl border border-slate-100/50">
                        <div className="flex items-center gap-4">
                           <div className={`p-2 rounded-xl ${trx.type === 'IN' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                              {trx.type === 'IN' ? <DollarSign className="w-4 h-4 translate-y-[-1px]" /> : <DollarSign className="w-4 h-4 translate-y-[1px]" />}
                           </div>
                           <div>
                              <p className="text-sm font-bold text-slate-800">
                                Stok {trx.type === 'IN' ? 'Masuk' : 'Keluar'} 
                                <span className={`ml-2 ${trx.type === 'IN' ? 'text-emerald-600' : 'text-red-600'}`}>
                                  {trx.type === 'IN' ? '+' : '-'}{trx.quantity}
                                </span>
                              </p>
                              <p className="text-[10px] text-slate-400 font-mono">Ref: {trx.ref || '-'}</p>
                           </div>
                        </div>
                        <span className="text-xs font-medium text-slate-500">
                          {new Date(trx.date).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            <div className="p-8 bg-slate-50/50 border-t border-slate-50">
               <button
                 onClick={onClose}
                 className="w-full py-4 bg-white border border-slate-200 text-slate-600 font-bold rounded-2xl hover:bg-slate-50 transition-all shadow-sm"
               >
                 Tutup Detail
               </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
