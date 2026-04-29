import { useNavigate, useParams } from "react-router";
import { useContractStore } from "@/stores/contract-store";
import { StepContainer, StepIndicator, StepNavigation } from "@/components/wizard";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useEffect, useState } from "react";
import { FileText, Camera, PenTool, Upload, X, Check } from "lucide-react";

const STEPS = [
  { id: 1, title: "Plano" },
  { id: 2, title: "Cadastro" },
  { id: 3, title: "Dados" },
  { id: 4, title: "Endereço" },
  { id: 5, title: "Dependentes" },
  { id: 6, title: "Documentos" },
  { id: 7, title: "Pagamento" },
];

interface UploadedFile {
  name: string;
  size: number;
  type: string;
}

function DocumentsPage() {
  const { planSlug } = useParams<{ planSlug: string }>();
  const navigate = useNavigate();
  const { setCurrentStep, setSettings, settings } = useContractStore();

  const [dueDay, setDueDay] = useState(settings.dueDay || "");
  const [notes, setNotes] = useState(settings.notes || "");
  const [documents, setDocuments] = useState<UploadedFile[]>([]);
  const [selfie, setSelfie] = useState<UploadedFile | null>(null);
  const [signature, setSignature] = useState<UploadedFile | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setCurrentStep(6);
  }, [setCurrentStep]);

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "documents" | "selfie" | "signature",
  ) => {
    const files = e.target.files;
    if (!files) return;

    if (type === "documents") {
      const newFiles = Array.from(files).map((file) => ({
        name: file.name,
        size: file.size,
        type: file.type,
      }));
      setDocuments((prev) => [...prev, ...newFiles].slice(0, 9));
    } else if (type === "selfie") {
      setSelfie({
        name: files[0].name,
        size: files[0].size,
        type: files[0].type,
      });
    } else if (type === "signature") {
      setSignature({
        name: files[0].name,
        size: files[0].size,
        type: files[0].type,
      });
    }
  };

  const removeDocument = (index: number) => {
    setDocuments((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setSettings({
      dueDay,
      notes,
    });

    setTimeout(() => {
      setIsSubmitting(false);
      navigate(`/contract/${planSlug}/payment`);
    }, 500);
  };

  const handlePrev = () => {
    navigate(`/contract/${planSlug}/dependents`);
  };

  return (
    <div className="space-y-6">
      <StepIndicator steps={STEPS} currentStep={6} />

      <StepContainer
        title="Configurações e Documentação"
        description="Escolha o melhor dia de vencimento e anexe os documentos necessários"
      >
        <form onSubmit={handleSubmit}>
          <Card className="space-y-6 p-4 sm:p-6">
            <div className="space-y-4">
              <h3 className="font-semibold">
                Escolha o melhor dia de vencimento para você
              </h3>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="dueDay">Dia de Vencimento</Label>
                  <select
                    id="dueDay"
                    value={dueDay}
                    onChange={(e) => setDueDay(e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="">Selecione...</option>
                    <option value="5">Dia 5</option>
                    <option value="10">Dia 10</option>
                    <option value="15">Dia 15</option>
                    <option value="20">Dia 20</option>
                    <option value="25">Dia 25</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">
                  Se quiser, deixe uma observação
                </Label>
                <textarea
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  placeholder="Observações adicionais..."
                />
              </div>
            </div>

            <div className="space-y-4 border-t pt-6">
              <h3 className="flex items-center gap-2 font-semibold">
                <FileText className="size-5" />
                Anexe documentação de adesão
              </h3>

              <div className="space-y-4">
                <div className="rounded-lg border p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FileText className="size-5 text-muted-foreground" />
                      <span className="font-medium">Documentos</span>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {documents.length}/9
                    </span>
                  </div>

                  <div className="space-y-2">
                    {documents.map((doc, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between rounded bg-green-50 p-2 text-sm"
                      >
                        <div className="flex items-center gap-2">
                          <Check className="size-4 text-green-600" />
                          <span className="truncate">{doc.name}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeDocument(index)}
                          className="text-red-500 hover:text-red-600"
                        >
                          <X className="size-4" />
                        </button>
                      </div>
                    ))}

                    {documents.length < 9 && (
                      <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-dashed p-4 text-muted-foreground transition-colors hover:border-primary hover:text-primary">
                        <Upload className="size-5" />
                        <span>Clique para adicionar documentos</span>
                        <input
                          type="file"
                          multiple
                          accept="image/*,.pdf"
                          onChange={(e) => handleFileUpload(e, "documents")}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">
                    RG, CPF, Comprovante de residência, etc.
                  </p>
                </div>

                <div className="rounded-lg border p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Camera className="size-5 text-muted-foreground" />
                      <span className="font-medium">Selfie</span>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {selfie ? "1" : "0"}/1
                    </span>
                  </div>

                  {selfie ? (
                    <div className="flex items-center justify-between rounded bg-green-50 p-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Check className="size-4 text-green-600" />
                        <span className="truncate">{selfie.name}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelfie(null)}
                        className="text-red-500 hover:text-red-600"
                      >
                        <X className="size-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-dashed p-4 text-muted-foreground transition-colors hover:border-primary hover:text-primary">
                      <Camera className="size-5" />
                      <span>Clique para adicionar selfie</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileUpload(e, "selfie")}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>

                <div className="rounded-lg border p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <PenTool className="size-5 text-muted-foreground" />
                      <span className="font-medium">Assinatura</span>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {signature ? "1" : "0"}/1
                    </span>
                  </div>

                  {signature ? (
                    <div className="flex items-center justify-between rounded bg-green-50 p-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Check className="size-4 text-green-600" />
                        <span className="truncate">{signature.name}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSignature(null)}
                        className="text-red-500 hover:text-red-600"
                      >
                        <X className="size-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-dashed p-4 text-muted-foreground transition-colors hover:border-primary hover:text-primary">
                      <PenTool className="size-5" />
                      <span>Clique para adicionar assinatura</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileUpload(e, "signature")}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              </div>
            </div>
          </Card>

          <div className="mt-8">
            <StepNavigation
              onPrev={handlePrev}
              nextLabel="Continuar"
              isLoading={isSubmitting}
            />
          </div>
        </form>
      </StepContainer>
    </div>
  );
}

export { DocumentsPage };
