import { useNavigate, useParams } from "react-router";
import { useContractStore } from "@/stores/contract-store";
import { StepContainer, StepIndicator, StepNavigation } from "@/components/wizard";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import {
  CreditCard,
  QrCode,
  FileText,
  Check,
  ShieldCheck,
  Loader2,
} from "lucide-react";

const STEPS = [
  { id: 1, title: "Plano" },
  { id: 2, title: "Cadastro" },
  { id: 3, title: "Dados" },
  { id: 4, title: "Endereço" },
  { id: 5, title: "Dependentes" },
  { id: 6, title: "Documentos" },
  { id: 7, title: "Pagamento" },
];

type PaymentMethod = "pix" | "boleto" | "card";

function PaymentPage() {
  const { planSlug } = useParams<{ planSlug: string }>();
  const navigate = useNavigate();
  const {
    setCurrentStep,
    initialRegistration,
    personalData,
    planLevel,
    planType,
    dependents,
    resetStore,
  } = useContractStore();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    setCurrentStep(7);
  }, [setCurrentStep]);

  const getPlanPrice = () => {
    const prices: Record<string, string> = {
      plus: "153,90",
      full: "136,50",
      total: "120,30",
      present: "52,20",
    };
    return prices[planLevel || "plus"] || "153,90";
  };

  const getEnrollmentPrice = () => "250,00";

  const handlePayment = async () => {
    if (!paymentMethod) return;

    setIsProcessing(true);

    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsProcessing(false);
    setIsComplete(true);
  };

  const handleFinish = () => {
    resetStore();
    navigate("/");
  };

  const handlePrev = () => {
    navigate(`/contract/${planSlug}/documents`);
  };

  if (isComplete) {
    return (
      <div className="space-y-6">
        <StepIndicator steps={STEPS} currentStep={7} />

        <StepContainer title="Pagamento Confirmado!" description="">
          <Card className="flex flex-col items-center gap-6 p-8 text-center">
            <div className="flex size-20 items-center justify-center rounded-full bg-green-100">
              <Check className="size-10 text-green-600" />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-green-600">
                Contratação Realizada com Sucesso!
              </h2>
              <p className="mt-2 text-muted-foreground">
                Obrigado por escolher a Saúde Para Todos, {initialRegistration.name}!
              </p>
            </div>

            <div className="w-full max-w-md rounded-lg bg-muted p-4 text-left">
              <h3 className="mb-2 font-semibold">Próximos passos:</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-green-600" />
                  Você receberá um email com os detalhes do seu plano
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-green-600" />
                  Seu cartão de beneficiário será enviado em até 7 dias úteis
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-green-600" />
                  A telemedicina estará disponível em 48h
                </li>
              </ul>
            </div>

            <Button onClick={handleFinish} size="lg" className="gap-2">
              Voltar ao Início
            </Button>
          </Card>
        </StepContainer>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <StepIndicator steps={STEPS} currentStep={7} />

      <StepContainer
        title="Efetuar Pagamento"
        description="Escolha a forma de pagamento e finalize sua contratação"
      >
        <div className="space-y-6">
          <Card className="p-4 sm:p-6">
            <h3 className="mb-4 font-semibold">Resumo do Pedido</h3>

            <div className="space-y-3 border-b pb-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Plano</span>
                <span className="font-medium capitalize">
                  Vida {planLevel} {planType}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Titular</span>
                <span className="font-medium">{initialRegistration.name}</span>
              </div>
              {dependents.length > 0 && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Dependentes</span>
                  <span className="font-medium">{dependents.length}</span>
                </div>
              )}
            </div>

            <div className="space-y-3 border-b py-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Taxa de Adesão</span>
                <span className="font-medium">R$ {getEnrollmentPrice()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Mensalidade</span>
                <span className="font-medium">R$ {getPlanPrice()}/mês</span>
              </div>
            </div>

            <div className="flex justify-between pt-4 text-lg font-bold">
              <span>Total Hoje</span>
              <span className="text-green-600">R$ {getEnrollmentPrice()}</span>
            </div>
          </Card>

          <Card className="p-4 sm:p-6">
            <h3 className="mb-4 font-semibold">Forma de Pagamento</h3>

            <div className="grid gap-3 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => setPaymentMethod("pix")}
                className={`flex flex-col items-center gap-2 rounded-lg border-2 p-4 transition-all ${
                  paymentMethod === "pix"
                    ? "border-green-600 bg-green-50"
                    : "border-muted hover:border-primary"
                }`}
              >
                <QrCode
                  className={`size-8 ${
                    paymentMethod === "pix" ? "text-green-600" : "text-muted-foreground"
                  }`}
                />
                <span className="font-medium">PIX</span>
                <span className="text-xs text-muted-foreground">Aprovação imediata</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("boleto")}
                className={`flex flex-col items-center gap-2 rounded-lg border-2 p-4 transition-all ${
                  paymentMethod === "boleto"
                    ? "border-green-600 bg-green-50"
                    : "border-muted hover:border-primary"
                }`}
              >
                <FileText
                  className={`size-8 ${
                    paymentMethod === "boleto"
                      ? "text-green-600"
                      : "text-muted-foreground"
                  }`}
                />
                <span className="font-medium">Boleto</span>
                <span className="text-xs text-muted-foreground">Até 3 dias úteis</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("card")}
                className={`flex flex-col items-center gap-2 rounded-lg border-2 p-4 transition-all ${
                  paymentMethod === "card"
                    ? "border-green-600 bg-green-50"
                    : "border-muted hover:border-primary"
                }`}
              >
                <CreditCard
                  className={`size-8 ${
                    paymentMethod === "card"
                      ? "text-green-600"
                      : "text-muted-foreground"
                  }`}
                />
                <span className="font-medium">Cartão</span>
                <span className="text-xs text-muted-foreground">Crédito ou débito</span>
              </button>
            </div>
          </Card>

          {paymentMethod && (
            <Card className="p-4 sm:p-6">
              {paymentMethod === "pix" && (
                <div className="flex flex-col items-center gap-4 text-center">
                  <div className="flex size-48 items-center justify-center rounded-lg bg-muted">
                    <QrCode className="size-32 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Escaneie o QR Code com o app do seu banco
                  </p>
                  <p className="text-xs text-muted-foreground">
                    O código expira em 30 minutos
                  </p>
                </div>
              )}

              {paymentMethod === "boleto" && (
                <div className="flex flex-col items-center gap-4 text-center">
                  <FileText className="size-16 text-muted-foreground" />
                  <p className="text-muted-foreground">
                    O boleto será gerado após a confirmação
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Você receberá o boleto por email
                  </p>
                </div>
              )}

              {paymentMethod === "card" && (
                <div className="space-y-4">
                  <p className="text-center text-muted-foreground">
                    Você será redirecionado para o ambiente seguro de pagamento
                  </p>
                </div>
              )}
            </Card>
          )}

          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <ShieldCheck className="size-4" />
            <span>Pagamento 100% seguro</span>
          </div>

          <div className="flex gap-4">
            <Button type="button" variant="outline" onClick={handlePrev}>
              Voltar
            </Button>
            <Button
              onClick={handlePayment}
              disabled={!paymentMethod || isProcessing}
              className="flex-1 gap-2 bg-green-600 hover:bg-green-700"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Processando...
                </>
              ) : (
                <>Confirmar Pagamento</>
              )}
            </Button>
          </div>
        </div>
      </StepContainer>
    </div>
  );
}

export { PaymentPage };
