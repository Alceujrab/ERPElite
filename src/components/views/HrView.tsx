import { Card, CardContent, CardHeader, Badge } from '../ui/Layout';
import { Clock, Calculator, Building2 } from 'lucide-react';
import { formatCurrency } from '../../utils';

export function HrView() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">Recursos Humanos & Departamento Pessoal</h2>
          <p className="text-slate-400">Fichas de pagamento, controle de ponto e impostos integrados.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex items-center gap-2">
            <Calculator size={18}/> Cálculo de Salários e Comissões
          </CardHeader>
          <CardContent className="p-0">
             <table className="w-full text-left text-sm whitespace-nowrap">
                 <thead className="bg-white/5 text-slate-400 border-b border-white/5">
                  <tr>
                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider">Colaborador</th>
                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider">Fixo + Comissões</th>
                    <th className="px-4 py-3 font-medium text-xs uppercase tracking-wider">Descontos (INSS/IRRF)</th>
                    <th className="px-4 py-3 font-medium text-right text-xs uppercase tracking-wider">Líquido</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                   {[
                     { name: 'Ricardo (Vendas)', fixed: 2500, comm: 4500, disc: 1200 },
                     { name: 'Ana (Financeiro)', fixed: 4800, comm: 0, disc: 750 },
                     { name: 'Marcos (Oficina)', fixed: 3200, comm: 800, disc: 450 },
                   ].map((e,i) => (
                     <tr key={i} className="hover:bg-white/5 transition-colors">
                        <td className="px-4 py-3 font-medium text-slate-200">{e.name}</td>
                        <td className="px-4 py-3 text-slate-400"><span className="text-[10px] uppercase text-slate-500 font-bold">F:</span> <span className="text-white">{formatCurrency(e.fixed)}</span> <br/><span className="text-[10px] uppercase text-slate-500 font-bold">C:</span> <span className="text-white">{formatCurrency(e.comm)}</span></td>
                        <td className="px-4 py-3 text-red-500">- {formatCurrency(e.disc)}</td>
                        <td className="px-4 py-3 text-right font-bold text-amber-500 bg-white/5">{formatCurrency(e.fixed + e.comm - e.disc)}</td>
                     </tr>
                   ))}
                </tbody>
             </table>
             <div className="p-4 border-t border-white/5 flex justify-end">
                <button className="bg-amber-500 text-black px-4 py-2 text-xs font-bold uppercase tracking-wider rounded border-b border-amber-600 hover:bg-amber-400">Gerar Holerites em Lote</button>
             </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
            <Card>
            <CardHeader className="flex items-center gap-2">
                <Clock size={18}/> Relatório de Ponto (Ref. Tabela Vigente)
            </CardHeader>
            <CardContent>
                <div className="space-y-3">
                    <div className="p-3 border border-white/5 bg-white/5 rounded flex justify-between items-center text-sm">
                        <div>
                        <p className="font-medium text-slate-200">Jornada Presencial - Equipe Vendas</p>
                        <p className="text-xs text-slate-500">Baseado em login na plataforma</p>
                        </div>
                        <Badge variant="green">Em conformidade</Badge>
                    </div>
                    <div className="p-3 border border-white/5 bg-white/5 rounded flex justify-between items-center text-sm">
                        <div>
                        <p className="font-medium text-slate-200">Mecânica - Horas Extras</p>
                        <p className="text-xs text-slate-500">22 hrs excedentes este mês</p>
                        </div>
                        <Badge variant="yellow">Atenção</Badge>
                    </div>
                </div>
            </CardContent>
            </Card>

            <Card className="bg-white/5 border border-white/10">
                <CardContent className="p-4 flex gap-4 items-center">
                    <div className="w-12 h-12 bg-amber-500/10 text-amber-500 rounded-full flex items-center justify-center shrink-0">
                        <Building2 size={24}/>
                    </div>
                    <div>
                        <h4 className="font-medium text-slate-200">Tabelas de Imposto Sincronizadas</h4>
                        <p className="text-xs text-slate-400 leading-relaxed mt-1">O sistema ajusta os descontos de INSS/IRRF automaticamente baseados nas regras tributárias brasileiras vigentes.</p>
                    </div>
                </CardContent>
            </Card>

        </div>
      </div>
    </div>
  );
}
