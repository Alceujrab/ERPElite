import { Card, CardContent, CardHeader } from '../ui/Layout';
import { formatCurrency } from '../../utils';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { TrendingUp, CarFront, FileText, Wrench } from 'lucide-react';

const salesData = [
  { name: 'Jan', vendas: 400000, custo: 240000 },
  { name: 'Fev', vendas: 300000, custo: 139800 },
  { name: 'Mar', vendas: 550000, custo: 380000 },
  { name: 'Abr', vendas: 478000, custo: 290800 },
  { name: 'Mai', vendas: 689000, custo: 480000 },
  { name: 'Jun', vendas: 839000, custo: 580000 },
];

const teamData = [
  { name: 'Carlos Silva', vendas: 5 },
  { name: 'Ana Souza', vendas: 8 },
  { name: 'Roberto', vendas: 3 },
  { name: 'Mário (Online)', vendas: 12 },
];

export function DashboardView() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">Visão Geral (ERP)</h2>
          <p className="text-slate-400">Métricas consolidadas de vendas, estoque e oficina.</p>
        </div>
        <button className="bg-white/5 border border-white/10 text-slate-300 px-4 py-2 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors uppercase tracking-wider">
          Exportar Relatório PDF
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Faturamento Mensal', value: formatCurrency(839000), trend: '+12.5%', icon: <TrendingUp className="text-amber-500" /> },
          { label: 'Veículos em Estoque', value: '142 un.', trend: '+3 un.', icon: <CarFront className="text-amber-500" /> },
          { label: 'Leads Ativos (CRM)', value: '89', trend: '+14', icon: <FileText className="text-amber-500" /> },
          { label: 'O.S. em Aberto (Oficina)', value: '12', trend: '-2', icon: <Wrench className="text-amber-500" /> },
        ].map((stat, i) => (
          <Card key={i}>
            <CardContent className="p-5 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-400">{stat.label}</p>
                <div className="flex items-baseline gap-2 mt-1">
                  <h3 className="text-2xl font-bold text-white">{stat.value}</h3>
                  <span className="text-xs font-medium text-green-400 bg-green-500/10 px-1.5 py-0.5 rounded-md">{stat.trend}</span>
                </div>
              </div>
              <div className="p-3 bg-amber-500/10 text-amber-500 rounded-lg">
                {stat.icon}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>Faturamento vs Custos (Evolução)</CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={salesData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorVendas" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff1a" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} tickFormatter={(v) => `R$ ${v/1000}k`} />
                  <Tooltip wrapperClassName="!bg-[#141417] !border-white/10 !text-white" itemStyle={{color:'#f59e0b'}} />
                  <Area type="monotone" dataKey="vendas" stroke="#f59e0b" fillOpacity={1} fill="url(#colorVendas)" />
                  <Area type="monotone" dataKey="custo" stroke="#ef4444" fillOpacity={0} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>Desempenho por Vendedor</CardHeader>
          <CardContent>
             <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={teamData} layout="vertical" margin={{ top: 0, right: 0, left: 20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#ffffff1a" />
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <Tooltip wrapperClassName="!bg-[#141417] !border-white/10 !text-white" cursor={{fill: '#ffffff0d'}} />
                  <Bar dataKey="vendas" fill="#f59e0b" radius={[0, 4, 4, 0]} barSize={24} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
