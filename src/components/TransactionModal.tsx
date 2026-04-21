/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Save, ArrowDown, ArrowUp } from 'lucide-react';
import { Medicine, StockTransaction } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (transaction: Omit<StockTransaction, 'id' | 'medicineName'>) => void;
  medicines: Medicine[];
}

export const TransactionModal: React.FC<TransactionModalProps> = ({ isOpen, onClose, onSave, medicines }) => {
  const [formData, setFormData] = useState<Omit<StockTransaction, 'id' | 'medicineName'>>({
    medicineId: '',
    type: 'IN',
    quantity: 1,
    date: new Date().toISOString().split('T')[0],
    ref: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.medicineId) {
      alert('Pilih obat terlebih dahulu');
      return;
    }
    onSave(formData);
    onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'quantity' ? Number(value) : value
    }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-[60] p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-white w-full max-w-xl rounded-[2.5rem] shadow-2xl overflow-hidden"
          >
            <div className="p-8 pb-4 flex justify-between items-center border-b border-slate-50">
              <div>
                <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                  Catat Transaksi Stok
                </h2>
                <p className="text-slate-500 text-sm mt-1">Record mutasi stok obat masuk atau keluar.</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 pt-6 space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-slate-500 uppercase tracking-widest mb-2 px-1">Pilih Obat</label>
                  <select
                    required
                    name="medicineId"
                    value={formData.medicineId}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-emerald-500 font-bold text-slate-800 appearance-none cursor-pointer transition-all"
                  >
                    <option value="">-- Pilih Obat --</option>
                    {medicines.map(med => (
                      <option key={med.id} value={med.id}>{med.name} (Sisa: {med.stock} {med.unit})</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-500 uppercase tracking-widest mb-2 px-1">Tipe</label>
                    <div className="flex bg-slate-50 p-1 rounded-2xl">
                      <button
                        type="button"
                        onClick={() => setFormData(p => ({ ...p, type: 'IN' }))}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all ${
                          formData.type === 'IN' ? 'bg-emerald-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'
                        }`}
                      >
                        <ArrowUp className="w-4 h-4" /> Masuk
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData(p => ({ ...p, type: 'OUT' }))}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all ${
                          formData.type === 'OUT' ? 'bg-red-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'
                        }`}
                      >
                        <ArrowDown className="w-4 h-4" /> Keluar
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-500 uppercase tracking-widest mb-2 px-1">Jumlah</label>
                    <input
                      required
                      type="number"
                      min="1"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-emerald-500 font-bold text-slate-800 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-500 uppercase tracking-widest mb-2 px-1">No. Referensi / Invoice</label>
                  <input
                    name="ref"
                    value={formData.ref}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-emerald-500 font-bold text-slate-800 placeholder:text-slate-300 transition-all"
                    placeholder="Contoh: INV-2024001"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-500 uppercase tracking-widest mb-2 px-1">Tanggal</label>
                  <input
                    required
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-emerald-500 font-bold text-slate-800 transition-all"
                  />
                </div>
              </div>

              <div className="pt-6">
                <button
                  type="submit"
                  className={`w-full ${formData.type === 'IN' ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-100' : 'bg-red-600 hover:bg-red-700 shadow-red-100'} text-white px-6 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-xl`}
                >
                  <Save className="w-5 h-5" />
                  Simpan Transaksi
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
