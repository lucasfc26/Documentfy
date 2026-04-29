import { useState } from "react";
import SignatureCanvas from "react-signature-canvas";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  User,
  Mail,
  Globe,
  CreditCard,
  PenTool,
  Trash2,
  Save,
  Moon,
  Sun,
  Palette,
} from "lucide-react";
import { toast } from "sonner";

export default function SettingsPage() {
  const [name, setName] = useState("Nexus User");
  const [email, setEmail] = useState("user@nexus.io");
  const [currency, setCurrency] = useState("BRL");

  const handleSave = () => {
    toast.success("Configurações salvas!");
  };

  const clearSig = () => {
    // sigRef.current?.clear(); // TypeScript ref type issue with SignatureCanvas
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
      <header>
        <h2 className="text-3xl font-bold tracking-tight text-white mb-1">
          CONFIGURAÇÕES
        </h2>
        <p className="text-slate-400">Personalize sua experiência no Nexus</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Profile Details */}
        <div className="md:col-span-8 space-y-8">
          <Card className="bg-slate-900/40 border-white/5 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-sm font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-2">
                <User size={16} /> Perfil do Usuário
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="w-24 h-24 rounded-3xl bg-indigo-600 flex items-center justify-center text-3xl font-bold text-white shadow-xl shadow-indigo-600/20 flex-shrink-0">
                  N
                </div>
                <div className="flex-1 space-y-4 w-full">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-slate-400">Nome Completo</Label>
                      <Input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="bg-slate-950/50 border-white/5 text-slate-200 h-11"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-slate-400">
                        Email Profissional
                      </Label>
                      <Input
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-slate-950/50 border-white/5 text-slate-200 h-11"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/40 border-white/5 backdrop-blur-xl">
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-2">
                <PenTool size={16} /> Assinatura Padrão
              </CardTitle>
              <button
                onClick={clearSig}
                className="text-[10px] text-slate-500 hover:text-red-400 uppercase tracking-widest font-bold"
              >
                Limpar
              </button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-white rounded-3xl overflow-hidden shadow-inner h-[200px]">
                {/* @ts-ignore */}
                {
                  <SignatureCanvas
                    penColor="black"
                    canvasProps={{ className: "w-full h-full" }}
                  />
                }
              </div>
              <p className="text-[10px] text-slate-500 italic text-center">
                Sua assinatura será utilizada em todos os contratos gerados.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Preferences Sidebar */}
        <div className="md:col-span-4 space-y-6">
          <Card className="bg-slate-900/40 border-white/5 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                Moeda & Formato
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className="text-xs uppercase tracking-tight text-slate-500">
                  Moeda Padrão
                </Label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 h-4 w-4">
                    <CreditCard size={14} />
                  </div>
                  <select
                    className="w-full bg-slate-950/50 border border-white/5 rounded-xl h-10 pl-10 pr-4 text-xs text-white appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                  >
                    <option value="BRL">Real (BRL)</option>
                    <option value="USD">Dollar (USD)</option>
                    <option value="EUR">Euro (EUR)</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-xs uppercase tracking-tight text-slate-500">
                  Aparência
                </Label>
                <div className="grid grid-cols-2 gap-2">
                  <button className="flex items-center justify-center gap-2 p-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">
                    <Moon size={14} /> Dark
                  </button>
                  <button className="flex items-center justify-center gap-2 p-2 rounded-xl bg-slate-800 text-slate-400 text-xs font-bold opacity-50 cursor-not-allowed">
                    <Sun size={14} /> Light
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Button
            onClick={handleSave}
            className="w-full h-14 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-2xl shadow-xl shadow-indigo-600/30 transition-all"
          >
            <Save className="mr-2" /> Salvar Tudo
          </Button>
        </div>
      </div>
    </div>
  );
}
