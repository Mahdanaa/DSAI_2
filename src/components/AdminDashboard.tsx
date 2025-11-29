import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { MenuBuilder } from './MenuBuilder';
import { TemplateSelection } from './TemplateSelection';
import { MenuPreview } from './MenuPreview';
import { Analytics } from './Analytics';
import { PublicMenu } from './PublicMenu';
import { MenuSorter } from './MenuSorter';
import { LanguageProvider } from '../contexts/LanguageContext';
import { MenuProvider } from '../contexts/MenuContext';
// ✅ Ikon Lengkap & Building2
import { LayoutDashboard, Eye, BarChart3, Palette, Building2, GripVertical, LogOut, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';
import { Toaster } from './ui/sonner';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('builder');
  const [showPublicView, setShowPublicView] = useState(false);
  const { signOut, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut();
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  // Cek apakah sedang membuka link preview public
  const urlParams = new URLSearchParams(window.location.search);
  const isPublicView = urlParams.get('view') === 'public';

  // Konfigurasi Menu Navigasi
  const navItems = [
    { id: 'builder', label: 'Menu Builder', icon: LayoutDashboard },
    { id: 'sorter', label: 'Urutkan Menu', icon: GripVertical },
    { id: 'template', label: 'Template', icon: Palette },
    { id: 'preview', label: 'Preview', icon: Eye },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ];

  return (
    <LanguageProvider>
      {/* 🔥 PENTING: MenuProvider di paling luar agar data tetap hidup saat pindah tampilan */}
      <MenuProvider>
        
        {/* Logika Tampilan: Jika Public View aktif -> Tampilkan PublicMenu */}
        {(isPublicView || showPublicView) ? (
          <PublicMenu onBack={() => setShowPublicView(false)} />
        ) : (
          <div className="min-h-screen bg-gray-50/50 font-sans selection:bg-orange-100 selection:text-orange-900">
            
            {/* =========================================
                1. HEADER ATAS (Logo & User Info)
               ========================================= */}
            <header className="bg-white border-b border-gray-200">
              <div className="container mx-auto px-4 h-20 flex items-center justify-between">
                
                {/* KIRI: Logo Brand (Building2) */}
                <div className="flex items-center gap-4">
                  <div className="bg-gradient-to-br from-orange-500 to-yellow-500 p-2.5 rounded-xl shadow-sm">
                    {/* ✅ Ikon Building2 (Gedung) */}
                    <Building2 className="size-6 text-white" />
                  </div>
                  <div className="leading-tight">
                    <h1 className="font-extrabold text-xl text-gray-900 tracking-tight">DSAI Kitchen</h1>
                    <p className="text-xs text-gray-500 font-medium tracking-wide uppercase">Dashboard Admin</p>
                  </div>
                </div>

                {/* KANAN: User Info & Actions */}
                <div className="flex items-center gap-4">
                  {/* Info User (2 Baris dengan Jeda) */}
                  <div className="hidden md:flex flex-col items-end mr-2">
                    <span className="text-[10px] uppercase text-gray-400 font-bold tracking-wider mb-0.5 leading-none block">
                      Login sebagai:
                    </span>
                    <span className="text-sm font-bold text-gray-800 max-w-[150px] truncate leading-none block">
                      {user?.email?.split('@')[0]}
                    </span>
                  </div>

                  <div className="h-8 w-px bg-gray-200 hidden md:block"></div>

                  {/* Tombol View Public */}
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="hidden sm:flex gap-2 border-gray-200 text-gray-700 hover:text-orange-600 hover:border-orange-200 hover:bg-orange-50 font-medium h-10 px-4"
                    onClick={() => setShowPublicView(true)}
                  >
                    <ExternalLink className="size-4" />
                    <span className="hidden lg:inline">Lihat Menu</span>
                  </Button>

                  {/* Tombol Logout */}
                  <Button 
                    variant="ghost" 
                    size="icon"
                    onClick={handleLogout}
                    className="text-gray-400 hover:text-red-600 hover:bg-red-50 h-10 w-10 rounded-full"
                    title="Keluar"
                  >
                    <LogOut className="size-5" />
                  </Button>
                </div>
              </div>
            </header>

            {/* =========================================
                2. NAVBAR BAWAH (Menu Navigasi) - CENTER
               ========================================= */}
            <div className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
              {/* ✅ Flex Justify Center agar menu di tengah */}
              <div className="container mx-auto px-4 flex justify-center">
                <nav className="flex items-center gap-3 overflow-x-auto scrollbar-hide py-4 w-full justify-center">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    
                    return (
                      <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`
                          group flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl transition-all duration-200 ease-in-out whitespace-nowrap
                          ${isActive 
                            ? 'bg-gray-900 text-white shadow-lg shadow-gray-200 scale-105 ring-1 ring-gray-900' 
                            : 'bg-white text-gray-500 hover:bg-gray-50 hover:text-gray-900 border border-transparent hover:border-gray-200'
                          }
                        `}
                      >
                        {/* 🔥 PERBAIKAN DI SINI: Menambahkan backticks (`) */}
                        <Icon className={`size-5 transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                        <span className={`text-sm font-semibold tracking-wide ${isActive ? 'text-white' : 'text-gray-600 group-hover:text-gray-900'}`}>
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>

            {/* =========================================
                3. KONTEN UTAMA
               ========================================= */}
            <main className="container mx-auto px-4 py-8 max-w-6xl min-h-[calc(100vh-200px)]">
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                {activeTab === 'builder' && <MenuBuilder />}
                {activeTab === 'sorter' && <MenuSorter />}
                {activeTab === 'template' && <TemplateSelection />}
                {activeTab === 'preview' && <MenuPreview />}
                {activeTab === 'analytics' && <Analytics />}
              </div>
            </main>

            <Toaster />
          </div>
        )}
      </MenuProvider>
    </LanguageProvider>
  );
}