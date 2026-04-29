import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight, 
  DollarSign, 
  Calendar, 
  Target,
  Zap,
  BarChart3
} from 'lucide-react';
import { cn } from '@/lib/utils';

const monthlyData = [
  { month: 'Jan', revenue: 4500, status: 'positive' },
  { month: 'Fev', revenue: 5200, status: 'positive' },
  { month: 'Mar', revenue: 4800, status: 'negative' },
  { month: 'Abr', revenue: 6100, status: 'positive' },
  { month: 'Mai', revenue: 5900, status: 'negative' },
  { month: 'Jun', revenue: 7500, status: 'positive' },
];

const contractIncome = [
  { name: 'Nexus Portal', amount: 12000, received: 8000, status: 'partial' },
  { name: 'App Mobile v2', amount: 8500, received: 8500, status: 'paid' },
  { name: 'Dashboard Admin', amount: 4200, received: 1200, status: 'late' },
  { name: 'API Integration', amount: 3000, received: 0, status: 'pending' },
];

export default function FinancesPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white mb-1">FINANCEIRO</h2>
          <p className="text-slate-400">Controle total da sua rentabilidade freelancer</p>
        </div>
        <Badge variant="outline" className="border-emerald-500/30 bg-emerald-500/10 text-emerald-400 px-4 py-1 h-10 rounded-xl flex items-center gap-2">
          Melhor Mês: Junho <Zap className="h-4 w-4" />
        </Badge>
      </header>

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-slate-900/40 border-white/5 backdrop-blur-xl">
          <CardContent className="p-6 space-y-4">
            <div className="flex justify-between items-center text-slate-500 uppercase text-[10px] tracking-widest font-bold">
              Receita Anual <DollarSign className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="text-3xl font-bold text-white tracking-tight">R$ 142.400</div>
            <div className="flex items-center gap-1 text-xs text-emerald-400">
              <ArrowUpRight className="h-3 w-3" /> 12% vs ano passado
            </div>
          </CardContent>
        </Card>
        <Card className="bg-slate-900/40 border-white/5 backdrop-blur-xl">
          <CardContent className="p-6 space-y-4">
            <div className="flex justify-between items-center text-slate-500 uppercase text-[10px] tracking-widest font-bold">
              Média Mensal <BarChart3 className="h-4 w-4 text-indigo-400" />
            </div>
            <div className="text-3xl font-bold text-white tracking-tight">R$ 11.860</div>
            <div className="flex items-center gap-1 text-xs text-slate-500">
              Baseado nos últimos 12 meses
            </div>
          </CardContent>
        </Card>
        <Card className="bg-slate-900/40 border-white/5 backdrop-blur-xl">
          <CardContent className="p-6 space-y-4">
            <div className="flex justify-between items-center text-slate-500 uppercase text-[10px] tracking-widest font-bold">
              Pendentes <Calendar className="h-4 w-4 text-amber-400" />
            </div>
            <div className="text-3xl font-bold text-white tracking-tight">R$ 15.200</div>
            <div className="flex items-center gap-1 text-xs text-amber-400">
              4 pagamentos em aberto
            </div>
          </CardContent>
        </Card>
        <Card className="bg-slate-900/40 border-white/5 backdrop-blur-xl">
          <CardContent className="p-6 space-y-4">
            <div className="flex justify-between items-center text-slate-500 uppercase text-[10px] tracking-widest font-bold">
              Lucro Real <TrendingUp className="h-4 w-4 text-sky-400" />
            </div>
            <div className="text-3xl font-bold text-white tracking-tight">82%</div>
            <div className="flex items-center gap-1 text-xs text-slate-500">
              Descontando impostos e taxas
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Revenue Chart */}
        <Card className="lg:col-span-8 bg-slate-900/40 border-white/5 backdrop-blur-xl">
          <CardHeader className="flex flex-row items-center justify-between border-b border-white/5 pb-4">
            <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Fluxo de Receita (6 Meses)</CardTitle>
            <div className="flex gap-2">
              <div className="flex items-center gap-1 text-xs text-slate-400">
                <div className="w-2 h-2 rounded-full bg-indigo-500" /> Receita
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyData}>
                  <XAxis 
                    dataKey="month" 
                    stroke="#475569" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <YAxis 
                    stroke="#475569" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                    tickFormatter={(value) => `R$${value/1000}k`}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#6366f1" 
                    strokeWidth={4} 
                    dot={{ r: 4, fill: '#6366f1', strokeWidth: 2, stroke: '#1e293b' }}
                    activeDot={{ r: 6, strokeWidth: 0 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Growth Sidebar */}
        <Card className="lg:col-span-4 bg-slate-900/40 border-white/5 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Crescimento Mensal</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData}>
                  <Bar dataKey="revenue">
                    {monthlyData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        className={cn(
                          "transition-opacity duration-300 hover:opacity-80",
                          entry.status === 'positive' ? "fill-indigo-500" : "fill-slate-700"
                        )} 
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Detailed Contract Income */}
        <Card className="lg:col-span-12 bg-slate-900/40 border-white/5 backdrop-blur-xl overflow-hidden">
          <CardHeader className="border-b border-white/5">
            <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Relação Valor Previsto vs Recebido</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-900/50">
                  <tr className="text-[10px] text-slate-500 font-bold uppercase tracking-widest border-b border-white/5">
                    <th className="px-6 py-4">Projeto</th>
                    <th className="px-6 py-4">Valor Total</th>
                    <th className="px-6 py-4">Recebido</th>
                    <th className="px-6 py-4 text-center">Status Pagamento</th>
                    <th className="px-6 py-4 text-right">Progresso</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {contractIncome.map((item, i) => (
                    <tr key={i} className="hover:bg-white/5 transition-colors group">
                      <td className="px-6 py-6 font-medium text-white text-sm">{item.name}</td>
                      <td className="px-6 py-6 text-sm text-white">R$ {item.amount.toLocaleString()}</td>
                      <td className="px-6 py-6 text-sm text-emerald-400 font-semibold">R$ {item.received.toLocaleString()}</td>
                      <td className="px-6 py-6 text-center">
                        <Badge className={cn(
                          "text-[10px] uppercase font-bold px-2 py-0.5",
                          item.status === 'paid' ? "bg-emerald-500/10 text-emerald-500" :
                          item.status === 'partial' ? "bg-blue-500/10 text-blue-500" :
                          item.status === 'late' ? "bg-red-500/10 text-red-500" :
                          "bg-slate-700 text-slate-400"
                        )}>
                          {item.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-6">
                        <div className="flex items-center justify-end gap-3">
                          <div className="w-24 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-emerald-500 rounded-full" 
                              style={{ width: `${(item.received / item.amount) * 100}%` }}
                            />
                          </div>
                          <span className="text-xs text-slate-500 w-8 text-right">{Math.round((item.received / item.amount) * 100)}%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
