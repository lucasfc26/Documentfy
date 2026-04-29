import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Bell,
  Clock,
  MapPin,
  Video,
  User,
  ChevronRight,
  Plus,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function AgendaPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  const events = [
    {
      title: "Início: Nexus Frontend",
      time: "09:00 AM",
      category: "CONTRACT",
      color: "bg-indigo-500",
    },
    {
      title: "Reunião: Solaris Review",
      time: "14:30 PM",
      category: "MEETING",
      color: "bg-emerald-500",
    },
    {
      title: "Deadline: Luna Design",
      time: "18:00 PM",
      category: "DEADLINE",
      color: "bg-amber-500",
    },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white mb-1">
            AGENDA INTEGRADAS
          </h2>
          <p className="text-slate-400">
            Prazos, reuniões e marcos dos seus contratos
          </p>
        </div>
        <button className="p-3 bg-white/5 hover:bg-white/10 rounded-xl text-white transition-all">
          <Plus size={24} />
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Calendar Card */}
        <Card className="lg:col-span-12 xl:col-span-8 bg-slate-900/40 border-white/5 backdrop-blur-xl p-6">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-shrink-0 bg-slate-950/50 p-4 rounded-3xl border border-white/5">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="text-white"
                classNames={{
                  day_selected:
                    "bg-indigo-600 text-white hover:bg-indigo-600 focus:bg-indigo-600 rounded-full",
                  day_today: "bg-slate-800 text-white rounded-full",
                }}
              />
            </div>

            <div className="flex-1 space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-white">
                  Eventos de Hoje
                </h3>
                <span className="text-xs text-slate-500 font-mono italic">
                  23 de Abril, 2026
                </span>
              </div>

              <div className="space-y-4">
                {events.map((event, i) => (
                  <div
                    key={i}
                    className="group relative flex items-center gap-6 p-4 rounded-2xl bg-slate-900/50 border border-white/5 hover:border-white/10 transition-all cursor-pointer"
                  >
                    <div
                      className={cn(
                        "w-1.5 h-full absolute left-0 top-0 rounded-l-2xl",
                        event.color,
                      )}
                    />
                    <div className="flex flex-col items-center justify-center w-12 text-slate-500 font-mono">
                      <span className="text-sm font-bold text-white">
                        {event.time.split(" ")[0]}
                      </span>
                      <span className="text-[10px] opacity-50 uppercase">
                        {event.time.split(" ")[1]}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-white group-hover:text-indigo-400 transition-colors uppercase tracking-tight text-xs">
                        {event.category}
                      </h4>
                      <p className="text-base font-medium text-slate-300 mt-0.5">
                        {event.title}
                      </p>
                    </div>
                    <ChevronRight
                      size={18}
                      className="text-slate-600 group-hover:text-white group-hover:translate-x-1 transition-all"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* Small Notifications Grid */}
        <div className="lg:col-span-12 xl:col-span-4 space-y-6">
          <Card className="bg-slate-900/40 border-white/5 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                Próximos Prazos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="flex gap-4 p-3 rounded-xl bg-slate-800/30 hover:bg-slate-800/50 transition-colors cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500">
                      <Clock size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white underline decoration-amber-500/30 underline-offset-4">
                        Entrega Final: Nexus v1.2
                      </p>
                      <p className="text-xs text-slate-500 mt-1 italic">
                        Em 2 dias (Sexta-feira)
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-indigo-600 text-white rounded-3xl overflow-hidden relative group">
            <div className="p-8 space-y-4 relative z-10">
              <Bell size={32} className="opacity-50" />
              <h3 className="text-xl font-bold leading-tight">
                Você tem 4 reuniões agendadas para amanhã.
              </h3>
              <p className="text-indigo-200 text-sm">
                A primeira começa às 10:00 com a Nexus Tech.
              </p>
              <button className="bg-white text-indigo-600 px-6 py-2 rounded-xl text-sm font-bold shadow-lg shadow-black/10">
                Ver Mais
              </button>
            </div>
            <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
          </Card>
        </div>
      </div>
    </div>
  );
}
