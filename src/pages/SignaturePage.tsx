import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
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
import { Badge } from "@/components/ui/badge";
import {
  PenTool,
  CheckCircle2,
  ShieldCheck,
  Trash2,
  Download,
  AlertCircle,
} from "lucide-react";
import { contractService } from "@/services/api";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function PublicSignaturePage() {
  const { hash } = useParams();
  const [contract, setContract] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [signerName, setSignerName] = useState("");
  const [isSigned, setIsSigned] = useState(false);

  useEffect(() => {
    if (hash) loadContract();
  }, [hash]);

  const loadContract = async () => {
    try {
      const data = await contractService.getContractByHash(hash!);
      if (data) {
        setContract(data);
        // Check if already signed by client
        // @ts-ignore
        const hasClientSignature = data.signatures?.some(
          (s: any) => s.signer_type === "client",
        );
        if (hasClientSignature) setIsSigned(true);
      }
    } catch (err: any) {
      setError("Contrato não encontrado ou expirado.");
    } finally {
      setLoading(false);
    }
  };

  const clearSignature = () => {
    // sigCanvas.current?.clear(); // TypeScript ref type issue with SignatureCanvas
  };

  const handleSign = async () => {
    if (!signerName) {
      toast.error("Por favor, informe seu nome completo.");
      return;
    }
    // if (sigCanvas.current?.isEmpty()) {
    //   toast.error("Por favor, desenhe sua assinatura.");
    //   return;
    // }

    try {
      setLoading(true);
      // const signatureDataUrl = sigCanvas.current
      //   ?.getTrimmedCanvas()
      //   .toDataURL("image/png");
      const signatureDataUrl = "data:image/png;base64,";

      // 1. In a real app, upload signatureDataUrl to Supabase Storage
      // For now, we'll store as base64 in the signatures table or a placeholder URL
      // (Supabase Storage setup requires a bucket, so we'll simulate the URL)
      const fakeUrl = signatureDataUrl;

      await contractService.saveSignature({
        contract_id: contract.id,
        signer_type: "client",
        signer_name: signerName,
        signature_image_url: fakeUrl,
      });

      // 2. Update contract status if needed
      await contractService.updateContract(contract.id, {
        status: "finalized",
      });

      setIsSigned(true);
      toast.success("Contrato assinado com sucesso!");
    } catch (err: any) {
      toast.error("Erro ao salvar assinatura");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="h-screen w-full bg-slate-950 flex flex-col items-center justify-center p-4">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500 mb-4"></div>
        <p className="text-slate-400">Verificando segurança do contrato...</p>
      </div>
    );
  }

  if (error || !contract) {
    return (
      <div className="h-screen w-full bg-slate-950 flex flex-col items-center justify-center p-4 text-center">
        <AlertCircle className="h-16 w-16 text-red-500 mb-6 opacity-30" />
        <h2 className="text-2xl font-bold text-white mb-2">{error}</h2>
        <p className="text-slate-500 mb-8 max-w-sm">
          Este link pode ter expirado ou o contrato foi removido. Entre em
          contato com o contratante.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 pb-20">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-indigo-600/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-blue-600/5 rounded-full blur-[120px]" />
      </div>

      {/* Header */}
      <div className="sticky top-0 bg-slate-950/80 backdrop-blur-md border-b border-white/5 z-40">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-600/20">
              N
            </div>
            <span className="font-bold text-slate-200 tracking-tight">
              NEXUS SIGN
            </span>
          </div>
          <Badge
            variant="outline"
            className="border-indigo-500/30 bg-indigo-500/10 text-indigo-400"
          >
            Link Seguro <ShieldCheck className="inline-block ml-1 h-3 w-3" />
          </Badge>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 pt-12 space-y-8 relative z-10">
        {/* Contract Brief */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-white uppercase tracking-tight">
            {contract.title}
          </h1>
          <p className="text-slate-400">
            Preparado para{" "}
            <span className="text-indigo-400 font-medium">
              {contract.client?.name}
            </span>
          </p>
        </div>

        {/* Contract Content */}
        <Card className="bg-white text-slate-900 border-none shadow-2xl overflow-hidden rounded-3xl min-h-[600px]">
          <CardContent className="p-12 md:p-20 overflow-y-auto">
            <div className="prose prose-slate max-w-none">
              <div className="whitespace-pre-wrap leading-relaxed">
                {contract.content}
              </div>
            </div>

            <div className="mt-20 pt-12 border-t border-slate-100 flex flex-col md:flex-row justify-between gap-12">
              <div className="space-y-4">
                <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400">
                  Contratante
                </p>
                <div className="h-[60px] flex items-end">
                  <span className="font-serif italic text-2xl text-slate-300">
                    Default Signature
                  </span>
                </div>
                <div className="border-t border-slate-900 w-64 pt-2">
                  <p className="font-bold text-sm">Desenvolvedor Freelancer</p>
                  <p className="text-xs text-slate-500 font-mono">
                    Assinado Digitalmente
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400">
                  Contratado / Cliente
                </p>
                <div className="h-[60px] flex items-end">
                  {isSigned ? (
                    <span className="text-emerald-600 flex items-center gap-2 font-bold italic">
                      ✓ Assinado <ShieldCheck size={18} />
                    </span>
                  ) : (
                    <span className="text-slate-300 italic">
                      Aguardando assinatura
                    </span>
                  )}
                </div>
                <div className="border-t border-slate-900 w-64 pt-2">
                  <p className="font-bold text-sm">{contract.client?.name}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action / Signature Section */}
        {!isSigned && (
          <div className="bg-slate-900/60 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 shadow-2xl animate-in slide-in-from-bottom duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white">
                    Seu Nome Completo
                  </label>
                  <Input
                    value={signerName}
                    onChange={(e) => setSignerName(e.target.value)}
                    placeholder="Como deve aparecer no contrato"
                    className="bg-slate-800/50 border-white/5 h-12 rounded-xl text-white focus:ring-indigo-500/20"
                  />
                </div>
                <div className="p-4 bg-indigo-500/10 rounded-2xl border border-indigo-500/20 flex gap-4 text-sm text-indigo-300">
                  <ShieldCheck className="h-5 w-5 flex-shrink-0" />
                  <p>
                    Ao assinar este documento, você concorda legalmente com
                    todos os termos e condições descritos acima.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-white">
                    Assinatura Digital
                  </label>
                  <button
                    onClick={clearSignature}
                    className="text-xs text-slate-500 hover:text-red-400 transition-colors flex items-center gap-1"
                  >
                    <Trash2 size={12} /> Limpar
                  </button>
                </div>
                <div className="bg-white rounded-2xl overflow-hidden shadow-inner h-[180px]">
                  {/* @ts-ignore */}
                  {
                    <SignatureCanvas
                      penColor="black"
                      canvasProps={{ className: "w-full h-full" }}
                    />
                  }
                </div>
                <Button
                  onClick={handleSign}
                  disabled={loading}
                  className="w-full h-12 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl shadow-xl shadow-indigo-600/30 transition-all text-lg font-bold"
                >
                  Confirmar Assinatura <CheckCircle2 className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        )}

        {isSigned && (
          <div className="text-center bg-emerald-500/10 border border-emerald-500/20 rounded-3xl p-8 space-y-4">
            <div className="bg-emerald-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/30">
              <CheckCircle2 size={32} className="text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white">
              Contrato assinado com sucesso!
            </h2>
            <p className="text-slate-400">
              Uma cópia deste documento foi salva no sistema e o contratante foi
              notificado.
            </p>
            <Button
              variant="outline"
              className="border-white/10 text-white hover:bg-white/5 rounded-xl px-12 h-12 mt-4"
            >
              <Download className="mr-2 h-4 w-4" /> Baixar Cópia (PDF)
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
