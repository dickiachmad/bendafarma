/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { LayoutDashboard, Package, AlertTriangle, Settings, LogOut, ChevronRight, Menu, X, ArrowLeftRight, FileBarChart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onLogout: () => void;
  pharmacyName: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, isOpen, setIsOpen, onLogout, pharmacyName }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'inventory', label: 'Inventaris Obat', icon: Package },
    { id: 'transactions', label: 'Transaksi Stok', icon: ArrowLeftRight },
    { id: 'reports', label: 'Laporan', icon: FileBarChart },
    { id: 'low-stock', label: 'Stok Menipis', icon: AlertTriangle },
    { id: 'settings', label: 'Pengaturan', icon: Settings },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      <div
        className={`fixed top-0 left-0 h-full bg-white border-r border-slate-200 transition-all duration-300 z-50 overflow-hidden no-print ${
          isOpen ? 'w-64' : 'w-0 lg:w-24'
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="p-6 flex items-center gap-3">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <Package className="text-white w-5 h-5" />
            </div>
            {isOpen && (
              <span className="font-bold text-slate-800 text-lg tracking-tight whitespace-nowrap">{pharmacyName}</span>
            )}
          </div>

          <nav className="flex-1 px-3 space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (window.innerWidth < 1024) setIsOpen(false);
                }}
                className={`w-full flex ${isOpen ? 'flex-row' : 'lg:flex-col'} items-center gap-3 p-3 rounded-xl transition-all duration-200 group relative ${
                  activeTab === item.id
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                }`}
              >
                <item.icon className={`w-5 h-5 flex-shrink-0 ${activeTab === item.id ? 'text-emerald-600' : ''}`} />
                <span className={`font-medium transition-all duration-300 ${
                  isOpen 
                    ? 'opacity-100' 
                    : 'lg:text-[10px] lg:font-bold lg:uppercase lg:tracking-tighter lg:mt-1 opacity-0 lg:opacity-100 group-hover:opacity-100'
                } ${!isOpen && 'hidden lg:block'}`}>
                  {item.label}
                </span>
                {!isOpen && window.innerWidth >= 1024 && (
                   <div className="absolute left-20 bg-slate-800 text-white px-2 py-1 rounded text-xs opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50 whitespace-nowrap lg:hidden">
                     {item.label}
                   </div>
                )}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-slate-100 mb-2">
             <button 
                onClick={onLogout}
                className={`w-full flex ${isOpen ? 'flex-row' : 'lg:flex-col'} items-center gap-3 p-3 rounded-xl text-slate-500 hover:bg-red-50 hover:text-red-600 transition-all duration-200`}
              >
                <LogOut className="w-5 h-5 flex-shrink-0" />
                <span className={`font-medium whitespace-nowrap transition-all duration-300 ${
                  isOpen 
                    ? 'opacity-100' 
                    : 'lg:text-[10px] lg:font-bold lg:uppercase lg:tracking-tighter lg:mt-1 opacity-0 lg:opacity-100'
                } ${!isOpen && 'hidden lg:block'}`}>
                  Keluar
                </span>
             </button>
          </div>
        </div>
      </div>
    </>
  );
};
