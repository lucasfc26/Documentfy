import { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Plus,
  MoreHorizontal,
  Copy,
  ExternalLink,
  Trash2,
  FileEdit,
  FileDown,
  Hash,
} from "lucide-react";
import { contractService } from "@/services/api";
import { Contract } from "@/types";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const statusMap: Record<string, { label: string; color: string }> = {
  active: {
    label: "ATIVO",
    color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  },
  pending: {
    label: "PENDENTE",
    color: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  },
  finalized: {
    label: "ASSINADO",
    color: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  },
  cancelled: {
    label: "CANCELADO",
    color: "bg-red-500/10 text-red-400 border-red-500/20",
  },
  revision: {
    label: "REVISÃO",
    color: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
  },
};

export default function ContractsPage() {
  const [contracts, setContracts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    loadContracts();
  }, []);

  const loadContracts = async () => {
    try {
      const data = await contractService.getContracts();
      setContracts(data);
    } catch (error: any) {
      toast.error("Erro ao carregar contratos: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const copyPublicLink = (hash: string) => {
    const url = `${window.location.origin}/sign/${hash}`;
    navigator.clipboard.writeText(url);
    toast.success("Link público copiado!");
  };

  const filteredContracts = contracts.filter(
    (c) =>
      c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.client?.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-zinc-100 mb-1 uppercase">
            GESTÃO DE CONTRATOS
          </h2>
          <p className="text-zinc-500 font-medium">
            Total de {contracts.length} contratos encontrados
          </p>
        </div>
        <Button className="bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg h-10 px-6 shadow-lg shadow-emerald-500/20 flex items-center gap-2">
          <Plus className="h-4 w-4" /> Novo Contrato
        </Button>
      </header>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500 group-focus-within:text-emerald-400 transition-colors" />
          <Input
            placeholder="Pesquisar por cliente, projeto ou ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-zinc-900 border-zinc-800 text-zinc-100 h-10 rounded-full focus:ring-emerald-500/20 focus:border-emerald-500/50"
          />
        </div>
        <Button
          variant="outline"
          className="border-zinc-800 bg-zinc-900 text-zinc-500 hover:text-zinc-100 rounded-full h-10 px-6"
        >
          Filtrar
        </Button>
      </div>

      <Card className="bg-zinc-900 border-zinc-800 overflow-hidden rounded-2xl shadow-xl">
        <Table>
          <TableHeader className="bg-zinc-950/50">
            <TableRow className="border-zinc-800 hover:bg-transparent">
              <TableHead className="text-zinc-500 font-bold uppercase text-[11px] tracking-[0.2em] w-[100px] h-12">
                ID
              </TableHead>
              <TableHead className="text-zinc-500 font-bold uppercase text-[11px] tracking-[0.2em] h-12">
                Cliente
              </TableHead>
              <TableHead className="text-zinc-500 font-bold uppercase text-[11px] tracking-[0.2em] h-12">
                Projeto
              </TableHead>
              <TableHead className="text-zinc-500 font-bold uppercase text-[11px] tracking-[0.2em] h-12 text-right">
                Valor
              </TableHead>
              <TableHead className="text-zinc-500 font-bold uppercase text-[11px] tracking-[0.2em] h-12">
                Status
              </TableHead>
              <TableHead className="text-right h-12"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredContracts.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="text-center py-20 text-zinc-600 h-64 border-zinc-800 italic"
                >
                  {loading
                    ? "Carregando banco de dados..."
                    : "Nenhum contrato encontrado."}
                </TableCell>
              </TableRow>
            ) : (
              filteredContracts.map((contract) => (
                <TableRow
                  key={contract.id}
                  className="border-zinc-800 hover:bg-zinc-800/30 transition-colors group"
                >
                  <TableCell className="font-mono text-zinc-600 text-xs font-bold py-5">
                    #{contract.id.slice(0, 3).toUpperCase()}
                  </TableCell>
                  <TableCell className="py-5 font-semibold text-zinc-100">
                    <div className="flex flex-col">
                      <span>{contract.client?.name}</span>
                      <span className="text-[10px] text-zinc-600 font-normal">
                        {contract.client?.email}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-zinc-400 py-5 font-medium">
                    {contract.title}
                  </TableCell>
                  <TableCell className="text-sm font-bold text-zinc-200 py-5 text-right font-mono">
                    {new Intl.NumberFormat("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    }).format(contract.value)}
                  </TableCell>
                  <TableCell className="py-5">
                    <Badge
                      variant="outline"
                      className={cn(
                        "text-[9px] border px-2 py-0.5 font-bold uppercase tracking-wider",
                        statusMap[contract.status]?.color,
                      )}
                    >
                      {statusMap[contract.status]?.label}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right py-5 pr-6">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          className="h-8 w-8 p-0 text-zinc-500 hover:text-zinc-100 hover:bg-zinc-800"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="end"
                        className="w-56 bg-zinc-900 border-zinc-800 text-zinc-300"
                      >
                        <DropdownMenuItem className="hover:bg-zinc-800 cursor-pointer text-xs font-bold uppercase tracking-widest p-3">
                          <FileEdit className="mr-3 h-4 w-4" /> Editar Projeto
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="hover:bg-zinc-800 cursor-pointer text-xs font-bold uppercase tracking-widest p-3"
                          onClick={() => copyPublicLink(contract.public_hash)}
                        >
                          <ExternalLink className="mr-3 h-4 w-4" /> Link de
                          Assinatura
                        </DropdownMenuItem>
                        <DropdownMenuSeparator className="bg-zinc-800" />
                        <DropdownMenuItem className="text-red-400 hover:bg-red-400/10 cursor-pointer text-xs font-bold uppercase tracking-widest p-3">
                          <Trash2 className="mr-3 h-4 w-4" /> Excluir Registro
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
