/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Login } from './components/Login';
import { Dashboard } from './components/Dashboard';
import { Inventory } from './components/Inventory';
import { Reports } from './components/Reports';
import { Transactions } from './components/Transactions';
import { Settings } from './components/Settings';
import { MedicineModal } from './components/MedicineModal';
import { MedicineDetailsModal } from './components/MedicineDetailsModal';
import { TransactionModal } from './components/TransactionModal';
import { ConfirmModal } from './components/ConfirmModal';
import { Medicine, StockTransaction } from './types';
import { INITIAL_MEDICINES } from './constants';
import { Menu } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { downloadCSV } from './lib/exportUtils';

export default function App() {
  const [medicines, setMedicines] = useState<Medicine[]>(INITIAL_MEDICINES);
  const [transactions, setTransactions] = useState<StockTransaction[]>([]);
  const [pharmacyName, setPharmacyName] = useState('Benda Farma');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isTrxModalOpen, setIsTrxModalOpen] = useState(false);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [editingMedicine, setEditingMedicine] = useState<Medicine | null>(null);
  const [selectedMedicine, setSelectedMedicine] = useState<Medicine | null>(null);
  const [newPassword, setNewPassword] = useState('');
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [confirmConfig, setConfirmConfig] = useState<{
    title: string;
    message: string;
    onConfirm: () => void;
    type: 'danger' | 'warning' | 'info';
  }>({
    title: '',
    message: '',
    onConfirm: () => {},
    type: 'danger'
  });

  // Load from localStorage on mount
  useEffect(() => {
    const savedMeds = localStorage.getItem('apotek_stock');
    if (savedMeds) setMedicines(JSON.parse(savedMeds));
    
    const savedTrx = localStorage.getItem('apotek_transactions');
    if (savedTrx) setTransactions(JSON.parse(savedTrx));

    const savedName = localStorage.getItem('apotek_name');
    if (savedName) setPharmacyName(savedName);

    const session = localStorage.getItem('apotek_session');
    if (session === 'active') setIsLoggedIn(true);
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem('apotek_stock', JSON.stringify(medicines));
  }, [medicines]);

  useEffect(() => {
    localStorage.setItem('apotek_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('apotek_name', pharmacyName);
  }, [pharmacyName]);

  const handleLogin = () => {
    setIsLoggedIn(true);
    localStorage.setItem('apotek_session', 'active');
  };

  const handleLogout = () => {
    setConfirmConfig({
      title: 'Keluar Sistem',
      message: 'Apakah Anda yakin ingin keluar dari sistem manajemen Benda Farma?',
      type: 'warning',
      onConfirm: () => {
        setIsLoggedIn(false);
        localStorage.removeItem('apotek_session');
      }
    });
    setIsConfirmOpen(true);
  };

  const handleClearData = () => {
    setConfirmConfig({
      title: 'Hapus Semua Data',
      message: 'PERINGATAN: Ini akan menghapus SEMUA data obat dan transaksi secara permanen. Tindakan ini tidak dapat dibatalkan.',
      type: 'danger',
      onConfirm: () => {
        setMedicines(INITIAL_MEDICINES);
        setTransactions([]);
      }
    });
    setIsConfirmOpen(true);
  };

  const handleExportData = () => {
    const headers = ['id', 'name', 'category', 'stock', 'minStock', 'unit', 'price', 'expiryDate'];
    downloadCSV(medicines, `Backup_Database_${pharmacyName.replace(/\s+/g, '_')}.csv`, headers);
  };

  const handleChangePassword = (newPass: string) => {
    localStorage.setItem('apotek_password', newPass);
  };

  const handleAddMedicines = () => {
    setEditingMedicine(null);
    setIsModalOpen(true);
  };

  const handleEditMedicine = (medicine: Medicine) => {
    setEditingMedicine(medicine);
    setIsModalOpen(true);
  };

  const handleDeleteMedicine = (id: string) => {
    const med = medicines.find(m => m.id === id);
    setConfirmConfig({
      title: 'Hapus Obat',
      message: `Apakah Anda yakin ingin menghapus "${med?.name}" dari inventaris?`,
      type: 'danger',
      onConfirm: () => {
        setMedicines(prev => prev.filter(m => m.id !== id));
      }
    });
    setIsConfirmOpen(true);
  };

  const handleSaveMedicine = (data: Partial<Medicine>) => {
    if (editingMedicine) {
      setMedicines(prev => prev.map(m => m.id === editingMedicine.id ? { ...m, ...data } as Medicine : m));
    } else {
      const newMedicine: Medicine = {
        ...data,
        id: Math.random().toString(36).substr(2, 9),
        lastUpdated: new Date().toISOString(),
      } as Medicine;
      setMedicines(prev => [newMedicine, ...prev]);
    }
    setIsModalOpen(false);
  };

  const handleSaveTransaction = (data: Omit<StockTransaction, 'id' | 'medicineName'>) => {
    const medicine = medicines.find(m => m.id === data.medicineId);
    if (!medicine) return;

    const newTransaction: StockTransaction = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      medicineName: medicine.name,
    };

    // Update stock in medicines
    setMedicines(prev => prev.map(m => {
      if (m.id === data.medicineId) {
        const newStock = data.type === 'IN' ? m.stock + data.quantity : m.stock - data.quantity;
        return { ...m, stock: Math.max(0, newStock), lastUpdated: new Date().toISOString() };
      }
      return m;
    }));

    setTransactions(prev => [...prev, newTransaction]);
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
        onLogout={handleLogout}
        pharmacyName={pharmacyName}
      />

      <main className={`transition-all duration-300 min-h-screen ${isSidebarOpen ? 'lg:ml-64' : 'lg:ml-24'}`}>
        {/* Header Mobile */}
        <header className="lg:hidden p-4 bg-white border-b border-slate-200 sticky top-0 z-30 flex items-center justify-between no-print">
           <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xs">BF</span>
              </div>
              <span className="font-bold text-slate-800 tracking-tight">{pharmacyName}</span>
           </div>
           <button 
             onClick={() => setIsSidebarOpen(true)}
             className="p-2 hover:bg-slate-50 rounded-xl text-slate-600"
            >
             <Menu className="w-6 h-6" />
           </button>
        </header>

        <div className="p-4 md:p-8 lg:p-12 pb-24">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'dashboard' && (
                <Dashboard 
                  medicines={medicines} 
                  onStatClick={(tabId) => setActiveTab(tabId)}
                  pharmacyName={pharmacyName}
                />
              )}
              {activeTab === 'inventory' && (
                <Inventory 
                  medicines={medicines} 
                  onAdd={handleAddMedicines} 
                  onEdit={handleEditMedicine}
                  onDelete={handleDeleteMedicine}
                  onViewDetails={(med) => {
                    setSelectedMedicine(med);
                    setIsDetailsModalOpen(true);
                  }}
                />
              )}
              {activeTab === 'transactions' && (
                <Transactions 
                  transactions={transactions} 
                  onAddTransaction={() => setIsTrxModalOpen(true)} 
                />
              )}
              {activeTab === 'reports' && (
                <Reports medicines={medicines} transactions={transactions} />
              )}
              {activeTab === 'low-stock' && (
                <Inventory 
                  medicines={medicines.filter(m => m.stock <= m.minStock)} 
                  onAdd={handleAddMedicines} 
                  onEdit={handleEditMedicine}
                  onDelete={handleDeleteMedicine}
                  onViewDetails={(med) => {
                    setSelectedMedicine(med);
                    setIsDetailsModalOpen(true);
                  }}
                />
              )}
              {activeTab === 'settings' && (
                <Settings 
                  appName={pharmacyName}
                  onUpdateAppName={setPharmacyName}
                  onClearData={handleClearData}
                  onExportData={handleExportData}
                  onChangePassword={handleChangePassword}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <MedicineModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleSaveMedicine} 
        editingMedicine={editingMedicine}
      />

      <TransactionModal
        isOpen={isTrxModalOpen}
        onClose={() => setIsTrxModalOpen(false)}
        onSave={handleSaveTransaction}
        medicines={medicines}
      />

      <MedicineDetailsModal
        isOpen={isDetailsModalOpen}
        onClose={() => setIsDetailsModalOpen(false)}
        medicine={selectedMedicine}
        transactions={transactions}
      />

      <ConfirmModal
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={confirmConfig.onConfirm}
        title={confirmConfig.title}
        message={confirmConfig.message}
        type={confirmConfig.type}
      />
    </div>
  );
}
