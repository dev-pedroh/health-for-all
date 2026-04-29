import { IndividualLifeCard } from "@/components/individual-life-card";

function IndividualPresentLifePage() {
  const data = {
    descriptionCoverage: [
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
    planWaitingPeriod: [
      {
        title: "Consultas presenciais",
        description: "30 dias.",
      },
      {
        title: "Exames inclusos",
        description:
          "1 vez ao ano para titular e dependentes (carência de 90 dias).",
      },
      {
        title: "Consultas e exames com desconto",
        description: "30 dias.",
      },
    ],
    rules: [
      {
        title: "Idade máxima para dependentes",
        description: "24 anos.",
      },
      {
        title: "Dependentes legais",
        description: "Filhos e cônjuge.",
      },
      {
        title: "",
        description:
          "Todas as carências são contadas a partir do pagamento da adesão.",
      },
    ],
    paymentsInfo: [
      {
        label: "Adesão",
        value: "R$ 250,00",
        period: "",
      },
      {
        label: "Familiar",
        value: "R$ 219,90",
        period: "mês",
      },
      {
        label: "Adcionar pai/mãe, sogro e sogra do titular",
        value: "R$ 153,90",
        period: "mês",
      },
      {
        label: "Adicionar dependentes menores legais do titular",
        value: "R$ 65,90",
        period: "mês",
      },
    ],
  };

  return <IndividualLifeCard colorTheme={"present"} data={data} />;
}

export { IndividualPresentLifePage };
