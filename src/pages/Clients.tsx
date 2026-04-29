import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Plus, 
  Search, 
  Mail, 
  Phone, 
  Building2, 
  MoreVertical,
  ExternalLink,
  MessageSquare
} from 'lucide-react';
import { clientService } from '@/services/api';
import { toast } from 'sonner';

export default function ClientsPage() {
  const [clients, setClients] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadClients();
  }, []);

  const loadClients = async () => {
    try {
      const data = await clientService.getClients();
      setClients(data);
    } catch (error: any) {
      toast.error('Erro ao carregar clientes');
    } finally {
      setLoading(false);
    }
  };

  const filteredClients = clients.length > 0 ? clients.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.company?.toLowerCase().includes(searchTerm.toLowerCase())
  ) : [];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white mb-1">CLIENTES</h2>
          <p className="text-slate-400">Gerencie sua rede de contatos e parceiros</p>
        </div>
        <Button className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl h-11 px-6 shadow-lg shadow-indigo-600/20">
          <Plus className="mr-2 h-4 w-4" /> Novo Cliente
        </Button>
      </header>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
          <Input 
            placeholder="Buscar por nome, empresa ou email..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-slate-900/40 border-white/5 text-white h-11 rounded-xl focus:ring-indigo-500/20"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full py-20 text-center text-slate-500 italic">Carregando seus clientes...</div>
        ) : filteredClients.length === 0 ? (
          <div className="col-span-full py-20 text-center text-slate-500">
            <Users className="h-12 w-12 mx-auto mb-4 opacity-10" />
            <p>Nenhum cliente cadastrado ainda.</p>
          </div>
        ) : (
          filteredClients.map((client) => (
            <Card key={client.id} className="bg-slate-900/40 border-white/5 backdrop-blur-xl hover:border-white/10 transition-all group overflow-hidden">
              <CardHeader className="p-6 pb-4">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 flex items-center justify-center text-indigo-400 font-bold text-xl uppercase">
                      {client.name[0]}
                    </div>
                    <div>
                      <CardTitle className="text-lg font-bold text-white leading-none">{client.name}</CardTitle>
                      <div className="flex items-center gap-1.5 mt-1 text-slate-500 text-xs uppercase tracking-tight">
                        <Building2 size={12} className="text-slate-600" /> {client.company || 'Pessoa Física'}
                      </div>
                    </div>
                  </div>
                  <button className="text-slate-600 hover:text-white transition-colors">
                    <MoreVertical size={20} />
                  </button>
                </div>
              </CardHeader>
              <CardContent className="p-6 pt-0 space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-sm text-slate-400">
                    <Mail size={14} className="text-slate-600" /> {client.email || 'Email não informado'}
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-400">
                    <Phone size={14} className="text-slate-600" /> {client.phone || 'Telefone não informado'}
                  </div>
                </div>
                
                <div className="pt-4 border-t border-white/5 flex gap-2">
                  <Button variant="outline" className="flex-1 bg-white/5 border-white/5 text-slate-300 hover:text-white hover:bg-white/10 h-9 rounded-lg text-xs">
                    <MessageSquare size={14} className="mr-2" /> Mensagem
                  </Button>
                  <Button variant="outline" className="flex-1 bg-white/5 border-white/5 text-slate-300 hover:text-white hover:bg-white/10 h-9 rounded-lg text-xs">
                    <ExternalLink size={14} className="mr-2" /> Detalhes
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
import { Users } from 'lucide-react';
