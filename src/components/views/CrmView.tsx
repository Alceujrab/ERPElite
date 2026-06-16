import { useState } from 'react';
import { Card, CardContent, CardHeader, Badge } from '../ui/Layout';
import { Search, Plus, Filter, MessageSquare, Phone, MoreVertical, Sparkles } from 'lucide-react';
import { cn } from '../../utils';

export function CrmView() {
  const [search, setSearch] = useState('');

  const columns = [
    { id: 'lead_quente', title: 'Lead Quente', count: 3 },
    { id: 'cliente_novo', title: 'Cliente Novo', count: 5 },
    { id: 'atendimento', title: 'Em Atendimento', count: 4 },
    { id: 'negociacao', title: 'Em Negociação', count: 2 },
    { id: 'follow_up', title: 'Follow-Up', count: 1 },
  ];

  const leads = [
    { id: '1', name: 'Alceu Jr', vehicle: 'BMW 320i', val: 'R$ 215k', stage: 'lead_quente', score: 92, lastActivity: 'Há 10 min' },
    { id: '2', name: 'Mariana Costa', vehicle: 'Compass Longitude', val: 'R$ 145k', stage: 'lead_quente', score: 85, lastActivity: 'Há 2 hrs' },
    { id: '3', name: 'Carlos Silva', vehicle: 'Hilux SRX', val: 'R$ 280k', stage: 'atendimento', score: 65, lastActivity: 'Ontem' },
    { id: '4', name: 'Fernanda Lima', vehicle: 'Honda HR-V', val: 'R$ 130k', stage: 'negociacao', score: 98, lastActivity: 'Há 1 hora' },
  ];

  return (
    <div className="space-y-6 flex flex-col h-[calc(100vh-12rem)]">
      <div className="flex justify-between items-center shrink-0">
        <div>
          <h2 className="text-2xl font-bold text-white">CRM & Funil de Vendas</h2>
          <p className="text-slate-400">Gestão omnichannel, propostas e negociações com inteligência artificial.</p>
        </div>
        <div className="flex gap-2">
           <button className="bg-white/5 border border-white/10 text-slate-300 px-4 py-2 rounded-lg text-sm font-medium hover:bg-white/10 flex items-center gap-2 transition-colors">
            <Filter size={16}/> Filtros
          </button>
          <button className="bg-amber-500 text-[#141417] px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-wider hover:bg-amber-400 flex items-center gap-2 transition-colors">
            <Plus size={16}/> Nova Oportunidade
          </button>
        </div>
      </div>

      <div className="flex gap-4 items-center bg-[#141417] p-3 rounded-xl border border-white/5 shrink-0">
         <div className="relative flex-1 max-w-md">
           <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
           <input 
             type="text" 
             placeholder="Buscar leads, veículos ou telefones..." 
             className="w-full bg-white/5 border border-white/10 text-slate-200 rounded-lg pl-9 pr-4 py-2 text-sm focus:border-amber-500 outline-none transition-colors"
           />
         </div>
         <div className="h-8 w-px bg-white/10 mx-2"></div>
         <div className="flex items-center gap-2 text-xs font-medium text-amber-500 bg-amber-500/10 px-3 py-1.5 rounded-lg border border-amber-500/20">
            <Sparkles size={14} /> AI Copilot Ativo (Análise de Sentimentos OK)
         </div>
      </div>

      {/* Kanban Board */}
      <div className="flex-1 flex gap-6 overflow-x-auto pb-4 scrollbar-thin">
         {columns.map(col => (
            <div key={col.id} className="w-80 shrink-0 flex flex-col gap-4">
               {/* Column Header */}
               <div className="flex items-center justify-between pb-2 border-b border-white/10">
                  <h3 className="font-semibold text-slate-200 text-sm">{col.title}</h3>
                  <span className="bg-white/5 text-slate-400 text-xs px-2 py-0.5 rounded-full font-medium">
                     {leads.filter(l => l.stage === col.id).length}
                  </span>
               </div>

               {/* Cards Container */}
               <div className="flex-1 overflow-y-auto space-y-3 scrollbar-thin pr-1">
                  {leads.filter(l => l.stage === col.id).map(lead => (
                     <div key={lead.id} className="bg-[#141417] border border-white/10 rounded-xl p-4 hover:border-amber-500/50 transition-colors cursor-grab active:cursor-grabbing group">
                        <div className="flex justify-between items-start mb-2">
                           <div>
                              <h4 className="font-bold text-white text-sm">{lead.name}</h4>
                              <p className="text-xs text-slate-400 mt-0.5">{lead.vehicle}</p>
                           </div>
                           <button className="text-slate-500 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity">
                              <MoreVertical size={16}/>
                           </button>
                        </div>
                        
                        <div className="flex items-center justify-between mt-4">
                           <span className="font-bold text-emerald-400 text-sm">{lead.val}</span>
                           <div className="flex items-center gap-1 bg-[#0A0A0B] border border-white/5 px-2 py-1 rounded text-xs">
                              {lead.score > 80 ? <Sparkles size={12} className="text-amber-500"/> : null}
                              <span className={cn("font-medium", lead.score > 80 ? "text-amber-500" : "text-slate-400")}>
                                 Score: {lead.score}
                              </span>
                           </div>
                        </div>

                        <div className="pt-3 mt-3 border-t border-white/5 flex items-center justify-between text-slate-500">
                           <div className="flex gap-2">
                              <button className="hover:text-blue-400 transition-colors" title="WhatsApp">
                                 <MessageSquare size={14} />
                              </button>
                              <button className="hover:text-green-400 transition-colors" title="Ligar">
                                 <Phone size={14} />
                              </button>
                           </div>
                           <span className="text-[10px] uppercase font-bold tracking-wider">{lead.lastActivity}</span>
                        </div>
                     </div>
                  ))}
                  
                  {leads.filter(l => l.stage === col.id).length === 0 && (
                     <div className="border-2 border-dashed border-white/5 rounded-xl h-24 flex items-center justify-center text-xs text-slate-500 font-medium">
                        Arraste leads para cá
                     </div>
                  )}
               </div>
            </div>
         ))}
      </div>
    </div>
  );
}
