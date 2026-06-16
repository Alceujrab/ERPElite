import { LayoutDashboard, CarFront, FileEdit, DollarSign, Users, Wrench, Headphones, Building2, PanelLeftClose, PanelLeft, LogOut, Globe, Tag } from 'lucide-react';
import { Module } from '../../types';
import { cn } from '../../utils';

interface SidebarProps {
  currentModule: Module;
  onNavigate: (module: Module) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export function Sidebar({ currentModule, onNavigate, isCollapsed, onToggleCollapse }: SidebarProps) {
  const menuItems: { id: Module; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard ERP', icon: <LayoutDashboard size={20} /> },
    { id: 'crm', label: 'CRM / Leads', icon: <Users size={20} /> },
    { id: 'sales', label: 'Ponto de Venda', icon: <Tag size={20} /> },
    { id: 'inventory', label: 'Estoque & Anúncios', icon: <CarFront size={20} /> },
    { id: 'evaluation', label: 'Avaliação & Troca', icon: <FileEdit size={20} /> },
    { id: 'finance', label: 'Financeiro & Bancos', icon: <DollarSign size={20} /> },
    { id: 'hr', label: 'Recursos Humanos', icon: <Building2 size={20} /> },
    { id: 'shop', label: 'Oficina & Peças', icon: <Wrench size={20} /> },
    { id: 'client-portal', label: 'Portal do Cliente', icon: <Headphones size={20} /> },
    { id: 'website', label: 'Meu Site (Vitrine)', icon: <Globe size={20} /> },
  ];

  return (
    <div className={cn("bg-[#0F0F12] border-r border-white/5 text-slate-300 transition-all duration-300 flex flex-col pt-4 h-full relative", isCollapsed ? "w-20" : "w-64")}>
      <div className="flex items-center gap-3 px-4 mb-8">
        <div className="bg-amber-500 text-black p-1.5 rounded-lg shrink-0">
          <CarFront size={24} />
        </div>
        {!isCollapsed && (
          <div className="whitespace-nowrap overflow-hidden">
            <h1 className="font-semibold text-lg text-white tracking-tight">Elite <span className="text-amber-500">Veículos</span></h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest">& Locadora</p>
          </div>
        )}
      </div>

      <nav className="flex-1 px-3 space-y-1 overflow-y-auto overflow-x-hidden scrollbar-thin">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group relative",
              currentModule === item.id 
                ? "bg-white/5 text-white" 
                : "text-slate-400 hover:bg-white/5 hover:text-white"
            )}
            title={isCollapsed ? item.label : undefined}
          >
            <div className={cn("flex items-center justify-center", currentModule === item.id ? "text-amber-500" : "text-slate-400 group-hover:text-slate-300")}>
              {currentModule === item.id && <div className="absolute left-2 w-1.5 h-1.5 bg-amber-500 rounded-full" />}
              {item.icon}
            </div>
            {!isCollapsed && (
              <span className="font-medium text-sm whitespace-nowrap">{item.label}</span>
            )}
            {/* Tooltip for collapsed state */}
            {isCollapsed && (
              <div className="absolute left-full ml-4 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50">
                {item.label}
              </div>
            )}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-white/5 mt-auto flex justify-between items-center">
        {!isCollapsed && (
             <div className="flex items-center gap-2 overflow-hidden text-sm">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-orange-400 p-0.5">
                   <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center font-bold text-white text-xs">
                     ADM
                   </div>
                </div>
                <div className="truncate">
                    <p className="font-medium text-white text-xs truncate">Admin System</p>
                    <p className="text-[10px] text-slate-500 truncate">Configurações globais</p>
                </div>
             </div>
        )}
        <button 
          onClick={onToggleCollapse} 
          className={cn("p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white", isCollapsed && "mx-auto")}
        >
          {isCollapsed ? <PanelLeft size={18} /> : <PanelLeftClose size={18} />}
        </button>
      </div>
    </div>
  );
}
