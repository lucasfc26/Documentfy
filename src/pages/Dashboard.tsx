import { cn } from "@/lib/utils";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowUpRight,
  ArrowDownRight,
  Users,
  FileText,
  Clock,
  CheckCircle2,
  Calendar as CalendarIcon,
  Copy,
  ExternalLink,
  MoreHorizontal,
  DollarSign,
  Plus,
  FileCode,
} from "lucide-react";
import { motion } from "motion/react";

const revenueData = [
  { name: "Jan", revenue: 4000 },
  { name: "Fev", revenue: 3000 },
  { name: "Mar", revenue: 2000 },
  { name: "Abr", revenue: 2780 },
  { name: "Mai", revenue: 1890 },
  { name: "Jun", revenue: 2390 },
  { name: "Jul", revenue: 3490 },
];

const mockContracts = [
  {
    id: "#881",
    client: "Nexus Tech",
    status: "ASSINADO",
    tags: ["#Urgente", "#Frontend"],
    value: "R$ 5.000",
  },
  {
    id: "#861",
    client: "Solaris Inc",
    status: "PENDENTE",
    tags: ["#SaaS", "#Backend"],
    value: "R$ 12.500",
  },
  {
    id: "#882",
    client: "Luna Digital",
    status: "REVISÃO",
    tags: ["#Design"],
    value: "R$ 3.200",
  },
];

export default function Dashboard() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-zinc-100 mb-1 uppercase">
            DASHBOARD
          </h2>
          <p className="text-zinc-500 font-medium">
            Visão geral e fluxos de receita
          </p>
        </div>
        <button className="bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold px-6 py-2 rounded-lg transition-all shadow-[0_0_15px_-5px_rgba(16,185,129,0.5)]">
          Novo Contrato
        </button>
      </header>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Insights / Main Chart */}
        <Card className="lg:col-span-8 bg-zinc-900 border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
          <CardHeader className="flex flex-row items-center justify-between border-b border-zinc-800 pb-4">
            <div className="space-y-1">
              <CardTitle className="text-sm font-semibold text-zinc-400 uppercase tracking-widest leading-none">
                Insights Financeiros
              </CardTitle>
              <div className="flex items-center gap-2 pt-1">
                <span className="text-zinc-100 font-medium">
                  Faturamento <span className="text-emerald-500">+12%</span> em
                  relação ao mês anterior
                </span>
              </div>
            </div>
            <div className="p-2 bg-emerald-500/10 rounded-lg">
              <ArrowUpRight className="h-5 w-5 text-emerald-500" />
            </div>
          </CardHeader>
          <CardContent className="pt-8">
            <div className="h-[280px] w-full pr-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient
                      id="colorRevenue"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="5%"
                        stopColor="#10b981"
                        stopOpacity={0.15}
                      />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#27272a"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="name"
                    hide={false}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#71717a", fontSize: 11 }}
                    dy={10}
                  />
                  <YAxis hide={true} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#18181b",
                      borderColor: "#27272a",
                      borderRadius: "8px",
                      fontSize: "12px",
                    }}
                    itemStyle={{ color: "#10b981" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#10b981"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#colorRevenue)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Gestão de Contratos Quick View */}
        <Card className="lg:col-span-4 bg-zinc-900 border-zinc-800 rounded-2xl shadow-xl overflow-hidden">
          <CardHeader className="border-b border-zinc-800 pb-4">
            <CardTitle className="text-xs font-bold text-zinc-500 uppercase tracking-[0.2em]">
              Prazos Críticos
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-zinc-800">
              {mockContracts.map((contract, i) => (
                <div
                  key={i}
                  className="p-5 flex items-center justify-between group hover:bg-zinc-800/30 transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold text-zinc-600 px-1.5 py-0.5 bg-zinc-950 border border-zinc-800 rounded">
                        {contract.id}
                      </span>
                      <h4 className="text-sm font-semibold text-zinc-100">
                        {contract.client}
                      </h4>
                    </div>
                    <div className="flex gap-1.5 pt-1">
                      {contract.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge
                      variant="outline"
                      className={cn(
                        "text-[9px] border px-2 py-0.5 font-bold tracking-wider",
                        contract.status === "ASSINADO"
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                          : contract.status === "PENDENTE"
                            ? "bg-orange-500/10 text-orange-400 border-orange-500/20"
                            : "bg-blue-500/10 text-blue-400 border-blue-500/20",
                      )}
                    >
                      {contract.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full py-4 text-xs font-bold text-zinc-500 hover:text-zinc-300 transition-colors uppercase tracking-widest border-t border-zinc-800">
              Ver Todos Contratos
            </button>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
          <Card className="bg-zinc-900 border-zinc-800 rounded-2xl shadow-xl">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-emerald-500/10 rounded-lg">
                  <FileText className="h-5 w-5 text-emerald-500" />
                </div>
                <Badge
                  variant="outline"
                  className="border-zinc-800 text-[10px] font-bold text-zinc-500 tracking-wider"
                >
                  ATIVOS
                </Badge>
              </div>
              <div className="text-3xl font-bold text-zinc-100 mb-1">12</div>
              <p className="text-xs font-medium text-zinc-500 uppercase tracking-tighter">
                Projetos em desenvolvimento
              </p>
            </CardContent>
          </Card>
          <Card className="bg-zinc-900 border-zinc-800 rounded-2xl shadow-xl">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-orange-500/10 rounded-lg">
                  <Clock className="h-5 w-5 text-orange-500" />
                </div>
                <Badge
                  variant="outline"
                  className="border-zinc-800 text-[10px] font-bold text-zinc-500 tracking-wider"
                >
                  PENDENTES
                </Badge>
              </div>
              <div className="text-3xl font-bold text-zinc-100 mb-1">04</div>
              <p className="text-xs font-medium text-zinc-500 uppercase tracking-tighter">
                Aguardando assinatura
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Financial / Revenue Mini Chart */}
        <Card className="lg:col-span-8 bg-zinc-900 border-zinc-800 rounded-2xl shadow-xl overflow-hidden">
          <CardHeader className="bg-zinc-950/50 border-b border-zinc-800">
            <div className="flex justify-between items-center">
              <CardTitle className="text-xs font-bold text-zinc-400 uppercase tracking-[0.2em]">
                Fluxo de Receita Recente
              </CardTitle>
              <div className="text-lg font-bold text-emerald-500">
                R$ 14.250{" "}
                <span className="text-[10px] text-zinc-600 font-normal ml-1">
                  ESTE MÊS
                </span>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-2">
              {[
                {
                  name: "App Delivery Alpha",
                  client: "LogiTech S.A.",
                  value: "R$ 8.500",
                  trend: "UP",
                },
                {
                  name: "Refatoração Dashboard",
                  client: "Fintech Flow",
                  value: "R$ 3.200",
                  trend: "UP",
                },
                {
                  name: "Site Institucional",
                  client: "BioCare",
                  value: "R$ 2.550",
                  trend: "STABLE",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-zinc-800/30 transition-all border border-transparent hover:border-zinc-800"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-zinc-950 flex items-center justify-center border border-zinc-800 group-hover:border-emerald-500/30">
                      <DollarSign className="w-5 h-5 text-zinc-500" />
                    </div>
                    <div>
                      <h5 className="text-sm font-semibold text-zinc-100">
                        {item.name}
                      </h5>
                      <p className="text-[11px] text-zinc-500">{item.client}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-zinc-100 font-mono">
                      {item.value}
                    </div>
                    <div className="text-[9px] font-bold text-emerald-500 tracking-widest uppercase">
                      Processado
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
      {/* Floating UI bar update to Emerald / Zinc */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-zinc-900/90 backdrop-blur-2xl border border-zinc-800 px-6 py-3 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center gap-6 z-50">
        <div className="flex gap-2 mr-4 border-r border-zinc-800 pr-6">
          <div
            className="w-7 h-7 rounded-full bg-emerald-500 shadow-[0_0_15px_-3px_rgba(16,185,129,1)] cursor-pointer"
            title="Active"
          />
          <div className="w-7 h-7 rounded-full bg-zinc-700 cursor-pointer" />
          <div className="w-7 h-7 rounded-full bg-zinc-800 border border-zinc-700 cursor-pointer" />
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2.5 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-zinc-400 hover:text-zinc-100 transition-all border border-zinc-700/50">
            <Copy size={18} />
          </button>
          <button className="p-2.5 bg-emerald-600 hover:bg-emerald-500 rounded-lg text-white shadow-lg shadow-emerald-600/30 transition-all">
            <Plus size={18} />
          </button>
          <button className="p-2.5 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-zinc-400 hover:text-zinc-100 transition-all border border-zinc-700/50">
            <FileCode size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
