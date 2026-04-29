import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Bell, 
  CheckCircle2, 
  AlertTriangle, 
  Info, 
  Clock,
  Trash2,
  Check
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Novo contrato assinado', message: 'Nexus Tech assinou o contrato "Nexus Portal v1".', type: 'success', time: 'Há 5 minutos', unread: true },
    { id: 2, title: 'Pagamento pendente', message: 'O contrato "Lunar Design" está com pagamento atrasado há 2 dias.', type: 'error', time: 'Há 2 horas', unread: true },
    { id: 3, title: 'Lembrete de Reunião', message: 'Sua reunião com Solaris Inc começa em 30 minutos.', type: 'warning', time: 'Há 5 horas', unread: false },
    { id: 4, title: 'Template atualizado', message: 'O template "Contrato Padrão" foi atualizado com sucesso.', type: 'info', time: 'Ontem', unread: false },
  ]);

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, unread: false })));
  };

  const removeNotification = (id: number) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in duration-500">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white mb-1">NOTIFICAÇÕES</h2>
          <p className="text-slate-400">Fique por dentro das atualizações dos seus contratos</p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            onClick={markAllAsRead}
            className="border-white/5 bg-slate-900/40 text-slate-400 hover:text-white rounded-xl h-10 px-4 flex items-center gap-2"
          >
            <Check size={16} /> Lidas
          </Button>
          <Button 
            variant="outline" 
            className="border-white/5 bg-slate-900/40 text-red-500 hover:text-red-400 hover:bg-red-500/10 rounded-xl h-10 px-4"
          >
            <Trash2 size={16} /> Limpar
          </Button>
        </div>
      </header>

      <div className="space-y-4">
        {notifications.length === 0 ? (
          <div className="py-20 text-center text-slate-500 italic">Você não tem notificações no momento.</div>
        ) : (
          notifications.map((n) => (
            <Card key={n.id} className={cn(
              "bg-slate-900/40 border-white/5 backdrop-blur-xl transition-all group overflow-hidden",
              n.unread ? "border-l-4 border-l-indigo-500" : ""
            )}>
              <CardContent className="p-6 flex gap-4">
                <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0",
                  n.type === 'success' ? "bg-emerald-500/10 text-emerald-500" :
                  n.type === 'error' ? "bg-red-500/10 text-red-500" :
                  n.type === 'warning' ? "bg-amber-500/10 text-amber-500" :
                  "bg-blue-500/10 text-blue-500"
                )}>
                  {n.type === 'success' && <CheckCircle2 size={24} />}
                  {n.type === 'error' && <AlertTriangle size={24} />}
                  {n.type === 'warning' && <Clock size={24} />}
                  {n.type === 'info' && <Info size={24} />}
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-white text-lg">{n.title}</h4>
                    <span className="text-xs text-slate-500">{n.time}</span>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">{n.message}</p>
                </div>
                <button 
                  onClick={() => removeNotification(n.id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-600 hover:text-red-400 p-2"
                >
                  <Trash2 size={16} />
                </button>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
import { Button } from '@/components/ui/button';
