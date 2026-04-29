import { useNavigate, useParams } from "react-router";
import { useContractStore } from "@/stores/contract-store";
import { StepContainer, StepIndicator, StepNavigation } from "@/components/wizard";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CheckList } from "@/components/ui/custom/check-list";
import { PriceItem } from "@/components/ui/custom/price-item";
import { Item, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item";
import { Stethoscope, CalendarClock, ClipboardList } from "lucide-react";
import { useEffect } from "react";

const STEPS = [
  { id: 1, title: "Plano" },
  { id: 2, title: "Cadastro" },
  { id: 3, title: "Dados" },
  { id: 4, title: "Endereço" },
  { id: 5, title: "Dependentes" },
  { id: 6, title: "Documentos" },
  { id: 7, title: "Pagamento" },
];

const PLAN_DATA = {
  "individual-plus": {
    title: "Vida Plus Individual",
    colorTheme: "plus" as const,
    coverageDescription: [
      {
        title: "Telemedicina",
        description:
          "Atendimento 24h, 7 dias por semana para titular e dependentes, cobertura disponível em até 48h após adesão, sem carência.",
      },
      {
        title: "Consultas presenciais ilimitadas (13 especialidades)",
        description:
          "Clínica geral, cardiologia, urologia, ginecologia, pediatria, geriatria, endocrinologia, ortopedia, nutrição, otorrinolaringologia, dermatologia, oftalmologia e neurologia.",
      },
      {
        title: "Exames inclusos",
        description:
          "Hemograma, glicose, urina rotina e EPF para titular e dependentes.",
      },
      {
        title: "Outras consultas e exames",
        description: "Descontos exclusivos de até 70%.",
      },
      {
        title: "Assistência funeral",
        description:
          "Cobertura para titular e dependentes, com idade mínima de 14 anos e máxima de 70 anos.",
      },
    ],
    waitingPeriod: [
      { title: "Consultas presenciais", description: "30 dias." },
      {
        title: "Exames inclusos",
        description: "1 vez ao ano para titular e dependentes (carência de 90 dias).",
      },
      { title: "Consultas e exames com desconto", description: "30 dias." },
    ],
    rules: [
      { title: "Idade máxima para dependentes", description: "24 anos." },
      { title: "Dependentes legais", description: "Filhos e cônjuge." },
      {
        title: "",
        description: "Todas as carências são contadas a partir do pagamento da adesão.",
      },
    ],
    paymentInfo: [
      { label: "Adesão", value: "R$ 250,00", period: "" },
      { label: "Mensalidade", value: "R$ 153,90", period: "mês" },
    ],
  },
  "individual-full": {
    title: "Vida Plena Individual",
    colorTheme: "full" as const,
    coverageDescription: [
      {
        title: "Telemedicina",
        description:
          "Atendimento 24h, 7 dias por semana para titular e dependentes, cobertura disponível em até 48h após adesão, sem carência.",
      },
      {
        title: "Consultas presenciais ilimitadas (13 especialidades)",
        description:
          "Clínica geral, cardiologia, urologia, ginecologia, pediatria, geriatria, endocrinologia, ortopedia, nutrição, otorrinolaringologia, dermatologia, oftalmologia e neurologia.",
      },
      {
        title: "Exames inclusos",
        description: "Hemograma, glicose, urina rotina e EPF para titular e dependentes.",
      },
      {
        title: "Outras consultas e exames",
        description: "Descontos exclusivos de até 70%.",
      },
      {
        title: "Assistência funeral",
        description:
          "Cobertura para titular e dependentes, com idade mínima de 14 anos e máxima de 70 anos.",
      },
    ],
    waitingPeriod: [
      { title: "Consultas presenciais", description: "30 dias." },
      {
        title: "Exames inclusos",
        description: "1 vez ao ano para titular e dependentes (carência de 90 dias).",
      },
      { title: "Consultas e exames com desconto", description: "30 dias." },
    ],
    rules: [
      { title: "Idade máxima para dependentes", description: "24 anos." },
      { title: "Dependentes legais", description: "Filhos e cônjuge." },
      {
        title: "",
        description: "Todas as carências são contadas a partir do pagamento da adesão.",
      },
    ],
    paymentInfo: [
      { label: "Adesão", value: "R$ 250,00", period: "" },
      { label: "Mensalidade", value: "R$ 136,50", period: "mês" },
    ],
  },
  "individual-total": {
    title: "Vida Total Individual",
    colorTheme: "total" as const,
    coverageDescription: [
      {
        title: "Telemedicina",
        description:
          "Atendimento 24h, 7 dias por semana para titular e dependentes, cobertura disponível em até 48h após adesão, sem carência.",
      },
      {
        title: "Consultas presenciais ilimitadas (13 especialidades)",
        description:
          "Clínica geral, cardiologia, urologia, ginecologia, pediatria, geriatria, endocrinologia, ortopedia, nutrição, otorrinolaringologia, dermatologia, oftalmologia e neurologia.",
      },
      {
        title: "Exames inclusos",
        description: "Hemograma, glicose, urina rotina e EPF para titular e dependentes.",
      },
      {
        title: "Outras consultas e exames",
        description: "Descontos exclusivos de até 70%.",
      },
      {
        title: "Assistência funeral",
        description:
          "Cobertura para titular e dependentes, com idade mínima de 14 anos e máxima de 70 anos.",
      },
    ],
    waitingPeriod: [
      { title: "Consultas presenciais", description: "30 dias." },
      {
        title: "Exames inclusos",
        description: "1 vez ao ano para titular e dependentes (carência de 90 dias).",
      },
      { title: "Consultas e exames com desconto", description: "30 dias." },
    ],
    rules: [
      { title: "Idade máxima para dependentes", description: "24 anos." },
      { title: "Dependentes legais", description: "Filhos e cônjuge." },
      {
        title: "",
        description: "Todas as carências são contadas a partir do pagamento da adesão.",
      },
    ],
    paymentInfo: [
      { label: "Adesão", value: "R$ 250,00", period: "" },
      { label: "Mensalidade", value: "R$ 120,30", period: "mês" },
    ],
  },
  "individual-present": {
    title: "Vida Presente Individual",
    colorTheme: "present" as const,
    coverageDescription: [
      {
        title: "Telemedicina",
        description:
          "Atendimento 24h, 7 dias por semana para titular e dependentes, cobertura disponível em até 48h após adesão, sem carência.",
      },
      {
        title: "Checkup Médico Completo com 10 exames inclusos",
        description:
          "Hemograma, Glicemia, Colesterol, Triglicérides, Ureia, Creatinina, Urina, Parasitológico, Abdome Total e Eletrocardiograma.",
      },
      {
        title: "Outras consultas e exames",
        description: "Descontos exclusivos de até 70%.",
      },
      {
        title: "Seguro de Acidentes Pessoais",
        description: "Cobertura de R$ 10.000,00.",
      },
    ],
    waitingPeriod: [
      { title: "Consultas presenciais", description: "30 dias." },
      {
        title: "Exames inclusos",
        description: "1 vez ao ano para titular e dependentes (carência de 90 dias).",
      },
      { title: "Consultas e exames com desconto", description: "30 dias." },
    ],
    rules: [
      { title: "Idade máxima para dependentes", description: "24 anos." },
      { title: "Dependentes legais", description: "Filhos e cônjuge." },
      {
        title: "",
        description: "Todas as carências são contadas a partir do pagamento da adesão.",
      },
    ],
    paymentInfo: [
      { label: "Adesão", value: "R$ 250,00", period: "" },
      { label: "Mensalidade", value: "R$ 52,20", period: "mês" },
    ],
  },
};

function PlanSummaryPage() {
  const { planSlug } = useParams<{ planSlug: string }>();
  const navigate = useNavigate();
  const { setCurrentStep, setPlan } = useContractStore();

  const planKey = planSlug as keyof typeof PLAN_DATA;
  const planData = PLAN_DATA[planKey];

  useEffect(() => {
    setCurrentStep(1);
    if (planSlug) {
      const [type, level] = planSlug.split("-") as [string, string];
      setPlan(
        type as "individual" | "family",
        level as "plus" | "full" | "total" | "present",
        "natural",
      );
    }
  }, [planSlug, setCurrentStep, setPlan]);

  if (!planData) {
    return (
      <div className="text-center">
        <h1 className="text-2xl font-bold">Plano não encontrado</h1>
        <p className="text-muted-foreground">
          O plano solicitado não existe ou não está disponível.
        </p>
      </div>
    );
  }

  const colorTheme = planData.colorTheme;
  const cardHeaderClass = `bg-${colorTheme}-life-800 text-primary-foreground sm:p-3 text-center text-lg sm:text-xl font-bold gap-0`;
  const itemMediaClass = `p-3 bg-${colorTheme}-life-100/30 rounded-full`;
  const iconClass = `size-6 stroke-1.5 text-${colorTheme}-life-900`;
  const itemTitleClass = `text-lg sm:text-xl font-semibold text-${colorTheme}-life-800`;

  const handleNext = () => {
    navigate(`/contract/${planSlug}/registration`);
  };

  return (
    <div className="space-y-6">
      <StepIndicator steps={STEPS} currentStep={1} />

      <StepContainer
        title="Resumo do Plano"
        description="Confira os detalhes do plano selecionado"
      >
        <Card className="mx-auto w-full max-w-xl gap-0 rounded-lg border p-0 pt-4 shadow-2xl">
          <CardHeader className={cardHeaderClass}>{planData.title}</CardHeader>

          <CardContent className="flex flex-col items-center space-y-4 p-2 sm:space-y-6 sm:p-6">
            <Card className="w-full rounded-sm p-3 shadow-2xl sm:p-4">
              <ItemGroup className="flex flex-row flex-wrap gap-2 sm:gap-4">
                <ItemMedia
                  className={`rounded-full bg-${colorTheme}-life-100/30 p-2 sm:p-3`}
                >
                  <Stethoscope
                    className={`size-8 stroke-1 text-${colorTheme}-life-900 sm:size-10`}
                  />
                </ItemMedia>
                <Item className="flex-col items-start gap-1 p-0 sm:gap-2">
                  <ItemTitle className={itemTitleClass}>
                    Coberturas - Saúde Para Todos
                  </ItemTitle>
                  <ItemTitle className="text-base font-medium text-muted-foreground sm:text-lg">
                    Titular + 3 Dependentes
                  </ItemTitle>
                </Item>
              </ItemGroup>
              <CheckList data={planData.coverageDescription} />
            </Card>

            <ItemGroup className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
              <Card className="w-full gap-4 rounded-sm p-3 shadow-2xl sm:p-4">
                <ItemGroup className="flex items-center gap-4">
                  <ItemMedia className={itemMediaClass}>
                    <CalendarClock className={iconClass} />
                  </ItemMedia>
                  <ItemTitle className={itemTitleClass}>Carências</ItemTitle>
                </ItemGroup>
                <CheckList data={planData.waitingPeriod} />
              </Card>

              <Card className="w-full gap-4 rounded-sm p-3 shadow-2xl sm:p-4">
                <ItemGroup className="flex items-center gap-4">
                  <ItemMedia className={itemMediaClass}>
                    <ClipboardList className={iconClass} />
                  </ItemMedia>
                  <ItemTitle className={itemTitleClass}>Regras Gerais</ItemTitle>
                </ItemGroup>
                <CheckList data={planData.rules} />
              </Card>
            </ItemGroup>

            <ItemGroup className="flex w-full flex-col gap-2 overflow-hidden">
              {planData.paymentInfo.map((payment, index) => (
                <PriceItem key={index} className="p-0" data={payment} />
              ))}
            </ItemGroup>
          </CardContent>
        </Card>

        <div className="mt-8">
          <StepNavigation
            showPrev={false}
            nextLabel="Selecionar Plano"
            onNext={handleNext}
          />
        </div>
      </StepContainer>
    </div>
  );
}

export { PlanSummaryPage };
