import { useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { DashboardView } from './components/views/DashboardView';
import { InventoryView } from './components/views/InventoryView';
import { EvaluationView } from './components/views/EvaluationView';
import { FinanceView } from './components/views/FinanceView';
import { HrView } from './components/views/HrView';
import { ClientPortalView } from './components/views/ClientPortalView';
import { CrmView } from './components/views/CrmView';
import { ShopView } from './components/views/ShopView';
import { WebsiteView } from './components/views/WebsiteView';
import { SalesView } from './components/views/SalesView';
import { Module } from './types';
import { Bell, Search, Settings } from 'lucide-react';
import { cn } from './utils';

export default function App() {
  const [currentModule, setCurrentModule] = useState<Module>('dashboard');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Se for o portal do cliente, esconde a interface de admin e renderiza em tela cheia (como mock de site/portal)
  if (currentModule === 'client-portal') {
    return (
      <div className="min-h-screen bg-[#0A0A0B] text-slate-200 flex flex-col">
         {/* Simple Client Header */}
         <header className="bg-[#0A0A0B]/80 backdrop-blur-md border-b border-white/5 h-16 flex items-center px-6 justify-between shrink-0 sticky top-0 z-20">
            <div className="font-semibold text-xl text-white tracking-tight">Elite<span className="text-amber-500 font-normal">Veículos</span></div>
            <div className="flex items-center gap-4 text-sm font-medium">
               <button className="text-slate-400 hover:text-amber-500 transition-colors">Ajuda</button>
               <button className="text-slate-400 hover:text-amber-500 transition-colors">Meus Documentos</button>
               <button 
                  onClick={() => setCurrentModule('dashboard')} 
                  className="bg-white/5 text-white px-3 py-1.5 rounded-lg border border-white/10 hover:bg-white/10 text-xs transition-colors"
                >
                 [Sair] Voltar ao Admin ERP
               </button>
            </div>
         </header>
         <main className="flex-1 p-6 md:p-10 overflow-auto">
            <ClientPortalView />
         </main>
      </div>
    );
  }

  // Se for o site público, renderiza o mockup do site
  if (currentModule === 'website') {
    return (
      <WebsiteView 
        onNavigateToPortal={() => setCurrentModule('client-portal')} 
        onNavigateToAdmin={() => setCurrentModule('dashboard')} 
      />
    );
  }

  // Admin ERP View
  return (
    <div className="flex h-screen bg-[#0A0A0B] text-slate-200 overflow-hidden font-sans">
      <Sidebar 
        currentModule={currentModule} 
        onNavigate={setCurrentModule} 
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />
      
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-[#0A0A0B]/80 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-6 shrink-0 z-10">
           <div className="flex items-center gap-4 flex-1">
             <div className="relative max-w-md w-full">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
               <input 
                 type="text" 
                 placeholder="Busca universal (placa, cliente, contrato, APIFipe)..." 
                 className="w-full bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors"
               />
             </div>
           </div>

           <div className="flex items-center gap-4 shrink-0">
             <button className="relative p-2 text-slate-400 hover:bg-white/5 rounded-full transition-colors">
               <Bell size={20} />
               <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-amber-500 rounded-full border-2 border-[#0A0A0B]"></span>
             </button>
             <button className="p-2 text-slate-400 hover:bg-white/5 rounded-full transition-colors">
               <Settings size={20} />
             </button>
           </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
           <div className="max-w-7xl mx-auto w-full animate-fade-in pb-12">
             {currentModule === 'dashboard' && <DashboardView />}
             {currentModule === 'inventory' && <InventoryView />}
             {currentModule === 'evaluation' && <EvaluationView />}
             {currentModule === 'finance' && <FinanceView />}
             {currentModule === 'hr' && <HrView />}
             {currentModule === 'crm' && <CrmView />}
             {currentModule === 'sales' && <SalesView />}
             {currentModule === 'shop' && <ShopView />}
           </div>
        </main>
      </div>
    </div>
  );
}
