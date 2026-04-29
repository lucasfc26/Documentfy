import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { toast } from "sonner";

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      console.log(
        "[LOGIN] User already authenticated, redirecting to dashboard",
      );
      navigate("/", { replace: true });
    }
  }, [user, navigate]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    console.log(
      "[LOGIN] Attempting",
      isSignUp ? "signup" : "signin",
      "with email:",
      email,
    );

    try {
      if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/`,
          },
        });
        if (error) throw error;
        console.log("[LOGIN] Signup successful:", data.user?.email);
        toast.success(
          "Cadastro realizado! Verifique seu email para confirmar.",
        );
        setEmail("");
        setPassword("");
        setIsSignUp(false);
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        console.log("[LOGIN] Signin successful:", data.user?.email);
        toast.success("Bem-vindo de volta!");
        // Navigate to dashboard after successful login
        setTimeout(() => {
          navigate("/", { replace: true });
        }, 500);
      }
    } catch (error: any) {
      console.error("[LOGIN] Error:", error.message);
      toast.error(error.message || "Erro ao autenticar");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500/5 rounded-full blur-[120px]" />
      </div>

      <Card className="w-full max-w-md bg-zinc-900 border-zinc-800 shadow-2xl relative z-10">
        <CardHeader className="space-y-2 pt-8">
          <div className="flex justify-center mb-2">
            <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center shadow-[0_0_20px_-5px_rgba(16,185,129,0.5)]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-white"
              >
                <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                <path d="m9 15 2 2 4-4" />
              </svg>
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-center tracking-tight">
            Contractify<span className="text-emerald-500">.</span>
          </CardTitle>
          <CardDescription className="text-center text-zinc-500">
            {isSignUp
              ? "Plataforma definitiva de contratos"
              : "Gestão profissional para freelancers de elite"}
          </CardDescription>
        </CardHeader>
        <CardContent className="pb-8">
          <form onSubmit={handleAuth} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest px-1">
                Email
              </label>
              <Input
                type="email"
                placeholder="nome@exemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-zinc-950 border-zinc-800 text-zinc-100 placeholder:text-zinc-700 h-11 focus:ring-emerald-500/20 focus:border-emerald-500/50"
                required
              />
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between items-center px-1">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">
                  Senha
                </label>
                {!isSignUp && (
                  <button
                    type="button"
                    className="text-[10px] text-zinc-500 hover:text-emerald-400 font-bold uppercase tracking-wider"
                  >
                    Esqueceu?
                  </button>
                )}
              </div>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-zinc-950 border-zinc-800 text-zinc-100 placeholder:text-zinc-700 h-11 focus:ring-emerald-500/20 focus:border-emerald-500/50"
                required
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold h-11 mt-2 shadow-lg shadow-emerald-500/20"
              disabled={loading}
            >
              {loading
                ? "Processando..."
                : isSignUp
                  ? "Criar Conta"
                  : "Acessar Dashboard"}
            </Button>
            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-xs font-bold text-zinc-500 hover:text-zinc-300 uppercase tracking-widest transition-all"
              >
                {isSignUp
                  ? "Já possui conta? Entrar"
                  : "Novo por aqui? Criar conta"}
              </button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
