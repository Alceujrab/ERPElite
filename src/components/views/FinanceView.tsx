import { useState } from 'react';
import { Card, CardContent, CardHeader, Badge } from '../ui/Layout';
import { Landmark, ArrowUpRight, ArrowDownRight, CreditCard, RefreshCcw, HandCoins, Calendar, Filter, AlertCircle } from 'lucide-react';
import { formatCurrency, cn } from '../../utils';

export function FinanceView() {
  const [activeTab, setActiveTab] = useState<'conciliacao' | 'pagar' | 'receber'>('conciliacao');

  const contasAPagar = [
    { id: 1, desc: 'Aluguel do Imóvel', due: 'Hoje', val: 8500, category: 'Despesas Fixas', status: 'pendente' },
    { id: 2, desc: 'Fornecedor de Peças (Oficina)', due: 'Hoje', val: 3840.50, category: 'Fornecedores', status: 'pendente' },
    { id: 3, desc: 'Marketing (Google Ads)', due: 'Amanhã', val: 2000, category: 'Marketing', status: 'agendado' },
  ];

  const contasAReceber = [
    { id: 1, desc: 'Parcela Financiamento (Carro HRV)', due: 'Hoje', val: 1250, category: 'Financiamentos', status: 'atrasado' },
    { id: 2, desc: 'Mensalidade Seguro', due: 'Amanhã', val: 450, category: 'Serviços', status: 'pendente' },
    { id: 3, desc: 'Sinal de Negócio (Compass)', due: '18/Jun', val: 5000, category: 'Venda de Veículo', status: 'aguardando' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">Administração Financeira</h2>
          <p className="text-slate-400">Integrações de PIX, boletos, gateways e conciliação bancária.</p>
        </div>
        <button className="bg-amber-500 text-[#141417] px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-wider hover:bg-amber-400">Exportar Relatórios</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
         <Card className="bg-gradient-to-br from-amber-500/20 to-orange-500/10 border-amber-500/20 text-white">
           <CardContent className="p-5">
             <div className="flex items-center justify-between mb-2">
               <span className="text-slate-300 text-sm">Saldo Conciliado (Bancos)</span>
               <Landmark size={18} className="text-amber-500"/>
             </div>
             <h3 className="text-3xl font-bold">{formatCurrency(1450230.00)}</h3>
           </CardContent>
         </Card>
         <Card>
           <CardContent className="p-5">
             <div className="flex items-center justify-between mb-2">
               <span className="text-slate-400 text-sm">Contas a Receber (Hoje)</span>
               <ArrowUpRight size={18} className="text-green-500"/>
             </div>
             <h3 className="text-2xl font-bold text-white">{formatCurrency(45800.00)}</h3>
           </CardContent>
         </Card>
         <Card>
           <CardContent className="p-5">
             <div className="flex items-center justify-between mb-2">
               <span className="text-slate-400 text-sm">Contas a Pagar (Hoje)</span>
               <ArrowDownRight size={18} className="text-red-500"/>
             </div>
             <h3 className="text-2xl font-bold text-white">{formatCurrency(12340.50)}</h3>
           </CardContent>
         </Card>
         <Card>
           <CardContent className="p-5">
             <div className="flex items-center justify-between mb-2">
               <span className="text-slate-400 text-sm">Pagamentos Recorrentes</span>
               <RefreshCcw size={18} className="text-blue-500"/>
             </div>
             <h3 className="text-2xl font-bold text-white">{formatCurrency(8500.00)}</h3>
           </CardContent>
         </Card>
      </div>

      <div className="flex gap-4 border-b border-white/5 pb-px">
        <button 
          onClick={() => setActiveTab('conciliacao')} 
          className={cn("px-4 py-2 font-medium text-sm border-b-2 transition-colors", activeTab === 'conciliacao' ? "border-amber-500 text-amber-500" : "border-transparent text-slate-400 hover:text-white")}
        >
          Conciliação / Fluxo Geral
        </button>
        <button 
          onClick={() => setActiveTab('pagar')} 
          className={cn("px-4 py-2 font-medium text-sm border-b-2 transition-colors", activeTab === 'pagar' ? "border-red-500 text-red-500" : "border-transparent text-slate-400 hover:text-white")}
        >
          Contas a Pagar
        </button>
        <button 
          onClick={() => setActiveTab('receber')} 
          className={cn("px-4 py-2 font-medium text-sm border-b-2 transition-colors", activeTab === 'receber' ? "border-green-500 text-green-500" : "border-transparent text-slate-400 hover:text-white")}
        >
          Contas a Receber
        </button>
      </div>

      {activeTab === 'conciliacao' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
               Conciliação Automática (Gateways / Bancos)
            </CardHeader>
            <CardContent className="p-0">
               <div className="divide-y divide-white/5">
                 {[
                   { source: 'Itaú API - PIX Recebido', desc: 'Sinal Carro HRV (Lead: Marcos)', value: 5000, type: 'in', date: 'Hoje, 14:30', status: 'conciliado' },
                   { source: 'Mastercard Cielo', desc: 'Serviço OS #1042', value: 1200, type: 'in', date: 'Hoje, 11:15', status: 'pendente' },
                   { source: 'Bradesco Boleto Gerado', desc: 'Parcela Financiamento Cliente A', value: 850, type: 'in', date: 'Hoje, 09:00', status: 'aguardando' },
                   { source: 'Conta CCT - Débito Auto', desc: 'Folha de Pagamento', value: -42500, type: 'out', date: 'Ontem', status: 'conciliado' },
                 ].map((tx, i) => (
                   <div key={i} className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors">
                      <div className="flex gap-3 items-center">
                        <div className={`p-2 rounded-full ${tx.type === 'in' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                          {tx.type === 'in' ? <ArrowUpRight size={16}/> : <ArrowDownRight size={16}/>}
                        </div>
                        <div>
                          <p className="font-medium text-slate-200 text-sm">{tx.source}</p>
                          <p className="text-xs text-slate-500">{tx.desc} &bull; {tx.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-semibold text-sm ${tx.type === 'in' ? 'text-green-400' : 'text-red-400'}`}>
                          {tx.type === 'out' && '-'}{formatCurrency(Math.abs(tx.value))}
                        </p>
                        <Badge variant={tx.status === 'conciliado' ? 'green' : 'yellow'}>{tx.status}</Badge>
                      </div>
                   </div>
                 ))}
               </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
             <Card>
               <CardHeader>Gestão de Comissões e APIs</CardHeader>
               <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-3 border border-white/10 bg-white/5 rounded text-sm">
                     <div className="flex items-center gap-2 text-slate-300">
                       <HandCoins size={18} className="text-amber-500"/> Regra de Comissão Personalizada
                     </div>
                     <button className="text-amber-500 hover:underline">Configurar Matriz</button>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="bg-white/5 p-3 rounded border border-white/5">
                      <p className="text-slate-500 text-xs mb-1">Gateway Cartões</p>
                      <p className="font-medium text-slate-200 flex items-center gap-2"><CreditCard size={14}/> Cielo / Asaas (Online)</p>
                    </div>
                    <div className="bg-white/5 p-3 rounded border border-white/5">
                      <p className="text-slate-500 text-xs mb-1">Emissor BaaS</p>
                      <p className="font-medium text-slate-200 flex items-center gap-2"><Landmark size={14}/> Conta Stark Bank API</p>
                    </div>
                  </div>
               </CardContent>
             </Card>
          </div>
        </div>
      )}

      {activeTab === 'pagar' && (
        <Card>
           <CardHeader className="flex justify-between items-center border-b border-white/5">
              <span>Gestão de Contas a Pagar</span>
              <button className="text-xs bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded transition-colors flex items-center gap-1">
                 <Filter size={14}/> Filtros
              </button>
           </CardHeader>
           <CardContent className="p-0">
               <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-white/5 text-slate-400 border-b border-white/5">
                     <tr>
                        <th className="px-6 py-3 font-medium text-xs uppercase tracking-wider">Descrição / Categoria</th>
                        <th className="px-6 py-3 font-medium text-xs uppercase tracking-wider">Vencimento</th>
                        <th className="px-6 py-3 font-medium text-xs uppercase tracking-wider">Valor</th>
                        <th className="px-6 py-3 font-medium text-xs uppercase tracking-wider text-right">Status</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                     {contasAPagar.map((conta) => (
                        <tr key={conta.id} className="hover:bg-white/5 transition-colors group">
                           <td className="px-6 py-4">
                              <div className="font-medium text-slate-200">{conta.desc}</div>
                              <div className="text-[10px] text-slate-500 mt-0.5">{conta.category}</div>
                           </td>
                           <td className="px-6 py-4 text-slate-400 flex items-center gap-1 mt-2">
                              <Calendar size={12}/> {conta.due}
                           </td>
                           <td className="px-6 py-4 font-bold text-slate-200">{formatCurrency(conta.val)}</td>
                           <td className="px-6 py-4 text-right">
                              {conta.status === 'pendente' && <Badge variant="yellow">PENDENTE</Badge>}
                              {conta.status === 'agendado' && <Badge variant="blue">AGENDADO</Badge>}
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
           </CardContent>
        </Card>
      )}

      {activeTab === 'receber' && (
        <Card>
           <CardHeader className="flex justify-between items-center border-b border-white/5">
              <span>Gestão de Contas a Receber</span>
              <button className="text-xs bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded transition-colors flex items-center gap-1">
                 <Filter size={14}/> Filtros
              </button>
           </CardHeader>
           <CardContent className="p-0">
               <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-white/5 text-slate-400 border-b border-white/5">
                     <tr>
                        <th className="px-6 py-3 font-medium text-xs uppercase tracking-wider">Descrição / Categoria</th>
                        <th className="px-6 py-3 font-medium text-xs uppercase tracking-wider">Vencimento</th>
                        <th className="px-6 py-3 font-medium text-xs uppercase tracking-wider">Valor</th>
                        <th className="px-6 py-3 font-medium text-xs uppercase tracking-wider text-right">Status</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                     {contasAReceber.map((conta) => (
                        <tr key={conta.id} className="hover:bg-white/5 transition-colors group">
                           <td className="px-6 py-4">
                              <div className="font-medium text-slate-200">{conta.desc}</div>
                              <div className="text-[10px] text-slate-500 mt-0.5">{conta.category}</div>
                           </td>
                           <td className="px-6 py-4 text-slate-400 flex items-center gap-1 mt-2">
                              {conta.status === 'atrasado' ? <AlertCircle size={12} className="text-red-500" /> : <Calendar size={12}/>} 
                              <span className={conta.status === 'atrasado' ? 'text-red-400 font-bold' : ''}>{conta.due}</span>
                           </td>
                           <td className="px-6 py-4 font-bold text-slate-200">{formatCurrency(conta.val)}</td>
                           <td className="px-6 py-4 text-right">
                              {conta.status === 'pendente' && <Badge variant="yellow">PENDENTE</Badge>}
                              {conta.status === 'atrasado' && <Badge variant="red">EM ATRASO</Badge>}
                              {conta.status === 'aguardando' && <Badge variant="blue">AGUARD. COMPENSAÇÃO</Badge>}
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
           </CardContent>
        </Card>
      )}
    </div>
  );
}
