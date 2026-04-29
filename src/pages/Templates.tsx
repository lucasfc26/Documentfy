import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  FileCode,
  Plus,
  Save,
  Trash2,
  Eye,
  Code,
  Info,
  Download,
  Copy,
  AlertCircle,
} from "lucide-react";
import { templateService } from "@/services/api";
import { documentService } from "@/services/documentService";
import { templateRenderer } from "@/services/templateRenderer";
import { contratoRenderer } from "@/services/contratoRenderer";
import { pdfGenerator } from "@/services/pdfGenerator";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { ContractTemplate } from "@/types";

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<ContractTemplate[]>([]);
  const [selectedTemplate, setSelectedTemplate] =
    useState<ContractTemplate | null>(null);
  const [loading, setLoading] = useState(true);
  const [editorView, setEditorView] = useState<"write" | "preview">("write");
  const [isGenerating, setIsGenerating] = useState(false);
  const [showTestData, setShowTestData] = useState(false);
  const [testData, setTestData] = useState<Record<string, string>>({});
  const [previewHTML, setPreviewHTML] = useState<string>("");

  // Detecta se o conteúdo é JSON de contrato
  const isContratoJSON = (content: string): boolean => {
    try {
      const parsed = JSON.parse(content);
      return !!(
        parsed.contrato &&
        (parsed.contrato.clausulas || parsed.contrato.partes)
      );
    } catch {
      return false;
    }
  };

  // Extrai variáveis do conteúdo (JSON ou Handlebars)
  const extrairVariaveis = (content: string): string[] => {
    try {
      if (isContratoJSON(content)) {
        return contratoRenderer.extrairVariaveisContrato(content);
      } else {
        return templateRenderer.extractVariables(content);
      }
    } catch {
      return [];
    }
  };

  useEffect(() => {
    loadTemplates();
  }, []);

  // Atualiza dados de teste quando template muda
  useEffect(() => {
    if (selectedTemplate?.content) {
      let exampleData = {};

      if (isContratoJSON(selectedTemplate.content)) {
        // Para JSON de contrato, extrai as variáveis e cria dados de exemplo
        const variables = extrairVariaveis(selectedTemplate.content);
        exampleData = variables.reduce(
          (acc, varName) => {
            acc[varName] = `[${varName}]`;
            return acc;
          },
          {} as Record<string, string>,
        );
      } else {
        // Para Handlebars, usa o serviço existente
        exampleData = documentService.generateExampleData(
          selectedTemplate.content,
        );
      }

      setTestData(exampleData);
    }
  }, [selectedTemplate?.id]);

  const loadTemplates = async () => {
    try {
      setLoading(true);
      console.log("[TEMPLATES] Loading templates...");
      const data = await templateService.getTemplates();
      console.log("[TEMPLATES] Loaded templates:", data?.length || 0);
      setTemplates(data || []);
    } catch (error: any) {
      console.error("[TEMPLATES] Error loading templates:", error.message);
      console.error("[TEMPLATES] Full error:", error);
      toast.error(error.message || "Erro ao carregar templates");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!selectedTemplate?.title || !selectedTemplate?.content) {
      toast.error("Preencha o título e conteúdo do template");
      return;
    }

    try {
      console.log("[TEMPLATES] Starting save process...");

      // Extrai variáveis (detecta JSON ou Handlebars)
      const variables = extrairVariaveis(selectedTemplate.content);
      console.log("[TEMPLATES] Extracted variables:", variables);

      const toSave = {
        ...selectedTemplate,
        variables,
      };

      if (selectedTemplate.id) {
        // Atualiza template existente
        console.log("[TEMPLATES] Updating template:", selectedTemplate.id);
        await templateService.updateTemplate(selectedTemplate.id, toSave);
        toast.success("Template atualizado com sucesso!");
        console.log("[TEMPLATES] Template updated successfully");
      } else {
        // Cria novo template
        console.log("[TEMPLATES] Creating new template:", toSave.title);
        const created = await templateService.createTemplate(toSave);
        if (created) {
          setSelectedTemplate(created);
          toast.success("Template criado com sucesso!");
          // @ts-ignore - Type issue with created response
          console.log("[TEMPLATES] Template created successfully:", created.id);
        }
      }

      await loadTemplates();
      console.log("[TEMPLATES] Templates reloaded");
    } catch (error: any) {
      console.error("[TEMPLATES] Error saving template:", error);
      console.error("[TEMPLATES] Error message:", error.message);
      console.error("[TEMPLATES] Full error:", error);
      toast.error(error.message || "Erro ao salvar template");
    }
  };

  const handleDelete = async () => {
    if (!selectedTemplate?.id) return;

    if (!confirm("Tem certeza que deseja deletar este template?")) {
      return;
    }

    try {
      await templateService.deleteTemplate(selectedTemplate.id);
      toast.success("Template deletado com sucesso!");
      setSelectedTemplate(null);
      loadTemplates();
    } catch (error: any) {
      toast.error("Erro ao deletar template");
      console.error(error);
    }
  };

  const handleDuplicate = async () => {
    if (!selectedTemplate?.id) return;

    try {
      await templateService.duplicateTemplate(selectedTemplate.id);
      toast.success("Template duplicado com sucesso!");
      loadTemplates();
    } catch (error: any) {
      toast.error("Erro ao duplicar template");
      console.error(error);
    }
  };

  const handleGeneratePDF = async () => {
    if (!selectedTemplate?.id) {
      toast.error("Selecione um template válido");
      return;
    }

    if (!selectedTemplate?.content) {
      toast.error("Template não tem conteúdo");
      return;
    }

    setIsGenerating(true);
    try {
      console.log("[PDF] Iniciando geração de PDF...");
      console.log("[PDF] Template ID:", selectedTemplate.id);
      console.log("[PDF] Dados de teste:", testData);

      // Detectar se é contrato JSON
      const isJSON = isContratoJSON(selectedTemplate.content);
      console.log("[PDF] É contrato JSON?", isJSON);

      let renderedHtml: string;

      if (isJSON) {
        // Para contrato JSON, renderizar diretamente
        console.log("[PDF] Renderizando contrato JSON...");
        renderedHtml = contratoRenderer.renderContratoJSON(
          selectedTemplate.content,
          testData,
        );
      } else {
        // Para templates Handlebars
        console.log("[PDF] Renderizando template Handlebars...");
        renderedHtml = templateRenderer.render(
          selectedTemplate.content,
          testData,
        );
      }

      console.log(
        "[PDF] HTML renderizado:",
        renderedHtml.substring(0, 100) + "...",
      );

      // Formatar para PDF
      const formattedHtml = templateRenderer.formatForPDF(renderedHtml);
      console.log("[PDF] HTML formatado para PDF");

      // Gerar PDF com download direto
      const filename = `${selectedTemplate.title}_${new Date().toLocaleDateString("pt-BR")}.pdf`;
      console.log("[PDF] Gerando PDF com nome:", filename);

      const pdfResult = await pdfGenerator.downloadPDF(
        formattedHtml,
        filename,
        {
          margin: 10,
          jsPDF: {
            orientation: "portrait",
            unit: "mm",
            format: "a4",
          },
        },
      );

      console.log("[PDF] Resultado da geração:", pdfResult);

      if (pdfResult.success) {
        toast.success("PDF gerado e baixado com sucesso!");
      } else {
        toast.error(pdfResult.error || "Erro ao gerar PDF");
        console.error("[PDF] Erro:", pdfResult.error);
      }
    } catch (error: any) {
      console.error("[PDF] Exceção:", error);
      toast.error("Erro ao gerar PDF: " + error.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePreview = async () => {
    if (!selectedTemplate?.content) {
      toast.error("Selecione um template para visualizar");
      return;
    }

    setIsGenerating(true);
    try {
      let html: string;

      // Detecta se é JSON de contrato
      if (isContratoJSON(selectedTemplate.content)) {
        console.log("[TEMPLATES] Rendering as contract JSON");
        html = contratoRenderer.renderContratoJSON(
          selectedTemplate.content,
          testData,
        );
      } else {
        console.log("[TEMPLATES] Rendering as Handlebars template");
        html = await documentService.generatePreview(
          selectedTemplate.content,
          testData,
        );
      }

      // Armazena HTML para exibição na aba de preview
      setPreviewHTML(html);

      // Muda automaticamente para aba de preview
      setEditorView("preview");

      toast.success("Visualização carregada!");
    } catch (error: any) {
      console.error("[TEMPLATES] Error generating preview:", error);
      toast.error("Erro ao gerar visualização: " + error.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleTestDataChange = (key: string, value: string) => {
    setTestData({
      ...testData,
      [key]: value,
    });
  };

  const renderPreview = (content: string): React.ReactNode => {
    if (!content) return null;

    // Se for JSON de contrato, mostra preview estruturado
    if (isContratoJSON(content)) {
      try {
        const parsed = JSON.parse(content);
        const titulo = parsed.contrato?.metadata?.titulo || "Contrato";
        const numClausulas = parsed.contrato?.clausulas?.length || 0;
        return (
          <div className="text-sm text-slate-300 space-y-2">
            <p className="font-semibold text-indigo-400">{titulo}</p>
            <p className="text-slate-500">{numClausulas} cláusulas</p>
            <p className="text-slate-500">
              Estrutura JSON de contrato válida ✓
            </p>
          </div>
        );
      } catch {
        return <span className="text-red-400">JSON inválido</span>;
      }
    }

    // Caso contrário, renderiza como Handlebars com badges
    const parts = content.split(/({{.*?}})/g);
    return (
      <>
        {parts.map((part, i) => {
          if (part.startsWith("{{") && part.endsWith("}}")) {
            const varName = part.slice(2, -2).trim();
            return (
              <Badge
                key={i}
                className="bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500/30 border-indigo-500/30 font-mono text-[10px] mx-1"
              >
                {varName}
              </Badge>
            );
          }
          return (
            <span
              key={i}
              className="text-slate-300 leading-relaxed text-sm whitespace-pre-wrap"
            >
              {part}
            </span>
          );
        })}
      </>
    );
  };

  const missingVariables = selectedTemplate?.content
    ? (() => {
        const variables = extrairVariaveis(selectedTemplate.content);
        if (isContratoJSON(selectedTemplate.content)) {
          // Para contrato JSON, não há "missing" - todas as variáveis são opcionais
          return [];
        }
        return templateRenderer.validateData(variables, testData);
      })()
    : [];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white mb-1">
            DYNAMICS TEMPLATES
          </h2>
          <p className="text-slate-400">
            Padrões de documentos inteligentes com variáveis
          </p>
        </div>
        <Button
          onClick={() =>
            setSelectedTemplate({
              title: "",
              content: "",
              variables: [],
            } as unknown as ContractTemplate)
          }
          className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl h-11"
        >
          <Plus className="mr-2 h-4 w-4" /> Novo Template
        </Button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar List */}
        <div className="lg:col-span-4 space-y-4">
          <Card className="bg-slate-900/40 border-white/5 backdrop-blur-xl">
            <CardHeader className="pb-3 border-b border-white/5">
              <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
                Meus Templates
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 overflow-y-auto max-h-[600px]">
              {loading ? (
                <div className="p-8 text-center text-slate-500 italic text-sm">
                  Carregando...
                </div>
              ) : templates.length === 0 ? (
                <div className="p-8 text-center text-slate-500 text-sm">
                  Nenhum template criado
                </div>
              ) : (
                templates.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setSelectedTemplate(t)}
                    className={cn(
                      "w-full text-left p-6 border-b border-white/5 transition-all text-white flex items-center justify-between group",
                      selectedTemplate?.id === t.id
                        ? "bg-indigo-600/10 border-l-2 border-l-indigo-500"
                        : "hover:bg-white/5",
                    )}
                  >
                    <div>
                      <div className="font-semibold text-sm">{t.title}</div>
                      <div className="text-[10px] text-slate-500 mt-1 uppercase tracking-tight">
                        {t.variables?.length || 0} variáveis dinâmicas
                      </div>
                    </div>
                    <FileCode
                      className={cn(
                        "h-4 w-4 transition-colors",
                        selectedTemplate?.id === t.id
                          ? "text-indigo-400"
                          : "text-slate-600 group-hover:text-slate-400",
                      )}
                    />
                  </button>
                ))
              )}
            </CardContent>
          </Card>
        </div>

        {/* Editor Area */}
        <div className="lg:col-span-8">
          {selectedTemplate ? (
            <div className="space-y-6">
              <Card className="bg-slate-900/40 border-white/5 backdrop-blur-xl overflow-hidden h-screen flex flex-col">
                <CardHeader className="border-b border-white/5 flex flex-row items-center justify-between space-y-0">
                  <div className="flex-1 mr-4">
                    <Input
                      placeholder="Título do Template"
                      value={selectedTemplate.title}
                      onChange={(e) =>
                        setSelectedTemplate({
                          ...selectedTemplate,
                          title: e.target.value,
                        })
                      }
                      className="bg-transparent border-none text-xl font-bold text-white placeholder:text-slate-600 focus-visible:ring-0 px-0 h-auto"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    {selectedTemplate.id && (
                      <>
                        <Button
                          variant="ghost"
                          className="text-blue-400 hover:text-blue-300 hover:bg-blue-500/10"
                          size="icon"
                          onClick={handleDuplicate}
                          title="Duplicar template"
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                          size="icon"
                          onClick={handleDelete}
                          title="Deletar template"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </>
                    )}
                    <Button
                      onClick={handleSave}
                      className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl px-6"
                    >
                      <Save className="mr-2 h-4 w-4" /> Salvar
                    </Button>
                  </div>
                </CardHeader>

                <div className="flex items-center gap-4 px-6 border-b border-white/5">
                  <button
                    onClick={() => setEditorView("write")}
                    className={cn(
                      "px-4 py-3 text-sm font-medium transition-all border-b-2",
                      editorView === "write"
                        ? "border-indigo-500 text-indigo-400"
                        : "border-transparent text-slate-500 hover:text-slate-300",
                    )}
                  >
                    <Code className="inline-block mr-2 h-4 w-4" /> Editor
                  </button>
                  <button
                    onClick={() => setEditorView("preview")}
                    className={cn(
                      "px-4 py-3 text-sm font-medium transition-all border-b-2",
                      editorView === "preview"
                        ? "border-indigo-500 text-indigo-400"
                        : "border-transparent text-slate-500 hover:text-slate-300",
                    )}
                  >
                    <Eye className="inline-block mr-2 h-4 w-4" /> Visualizar
                  </button>
                </div>

                <CardContent className="flex-1 p-6 overflow-auto flex flex-col">
                  {editorView === "write" ? (
                    <div className="h-full flex flex-col">
                      <div className="bg-blue-500/10 p-3 rounded-lg border border-blue-500/20 flex gap-3 text-xs text-blue-400">
                        <Info className="h-4 w-4 flex-shrink-0" />
                        <p>
                          Use chaves duplas{" "}
                          <code className="bg-slate-800 px-1 rounded text-white">
                            {"{{variavel}}"}
                          </code>{" "}
                          para definir campos que serão preenchidos ao gerar o
                          contrato.
                        </p>
                      </div>
                      <Textarea
                        placeholder="Comece a escrever seu contrato aqui..."
                        value={selectedTemplate.content}
                        onChange={(e) =>
                          setSelectedTemplate({
                            ...selectedTemplate,
                            content: e.target.value,
                          })
                        }
                        className="flex-1 bg-slate-900/50 border-white/5 text-white placeholder:text-slate-600 focus-visible:ring-indigo-500/20 resize-none font-sans leading-relaxed"
                      />
                    </div>
                  ) : previewHTML ? (
                    <iframe
                      srcDoc={previewHTML}
                      className="w-full h-full flex-1 border-0 rounded-xl bg-white"
                      title="Preview do Contrato"
                    />
                  ) : (
                    <div className="h-full flex-1 bg-slate-950/50 p-8 rounded-xl border border-white/5 overflow-y-auto custom-scrollbar flex items-center justify-center">
                      <div className="text-center text-slate-500">
                        <p>Clique em "Visualizar" para ver o contrato</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Test Data & Generation */}
              <Card className="bg-slate-900/40 border-white/5 backdrop-blur-xl">
                <CardHeader className="pb-3 border-b border-white/5">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-semibold text-white">
                      Gerar Documento
                    </CardTitle>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowTestData(!showTestData)}
                      className="text-slate-400 hover:text-white"
                    >
                      {showTestData ? "Ocultar" : "Mostrar"} Dados de Teste
                    </Button>
                  </div>
                </CardHeader>

                {showTestData && (
                  <CardContent className="space-y-4 pt-4">
                    {Object.keys(testData).length > 0 ? (
                      <>
                        {missingVariables.length > 0 && (
                          <div className="bg-yellow-500/10 p-3 rounded-lg border border-yellow-500/20 flex gap-3 text-xs text-yellow-400">
                            <AlertCircle className="h-4 w-4 flex-shrink-0" />
                            <p>
                              Variáveis obrigatórias faltando:{" "}
                              {missingVariables.join(", ")}
                            </p>
                          </div>
                        )}
                        <div className="space-y-3 max-h-[300px] overflow-y-auto">
                          {Object.entries(testData).map(([key, value]) => (
                            <div key={key}>
                              <label className="text-xs font-medium text-slate-400 block mb-1">
                                {key}
                              </label>
                              <Input
                                value={String(value || "")}
                                onChange={(e) =>
                                  handleTestDataChange(key, e.target.value)
                                }
                                placeholder={`Valor para ${key}`}
                                className="bg-slate-900/50 border-white/10 text-white placeholder:text-slate-600 text-sm"
                              />
                            </div>
                          ))}
                        </div>
                      </>
                    ) : (
                      <p className="text-slate-400 text-sm">
                        Nenhuma variável neste template
                      </p>
                    )}
                  </CardContent>
                )}

                <div className="border-t border-white/5 p-4 flex gap-2">
                  <Button
                    onClick={handlePreview}
                    disabled={
                      isGenerating || Object.keys(testData).length === 0
                    }
                    variant="outline"
                    className="flex-1"
                  >
                    <Eye className="mr-2 h-4 w-4" /> Visualizar2
                  </Button>
                  <Button
                    onClick={handleGeneratePDF}
                    disabled={
                      isGenerating ||
                      Object.keys(testData).length === 0 ||
                      missingVariables.length > 0
                    }
                    className="flex-1 bg-indigo-600 hover:bg-indigo-500"
                  >
                    {isGenerating ? (
                      <>Gerando...</>
                    ) : (
                      <>
                        <Download className="mr-2 h-4 w-4" /> Gerar PDF
                      </>
                    )}
                  </Button>
                </div>
              </Card>
            </div>
          ) : (
            <div className="h-[600px] flex flex-col items-center justify-center border-2 border-dashed border-white/5 rounded-3xl text-slate-600">
              <FileCode className="h-16 w-16 mb-4 opacity-10" />
              <p className="text-sm">
                Selecione ou crie um novo template para editar
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
