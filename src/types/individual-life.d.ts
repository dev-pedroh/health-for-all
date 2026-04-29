interface Description {
  title: string;
  description: string;
}

interface PlanWaitingPeriod {
  title: string;
  description: string;
}

interface Rules {
  title: string;
  description: string;
}

interface PaymentsInfo {
  label: string;
  value: string;
  period: string;
}

interface IndividualFullLife {
  descriptionCoverage: Description[];
  planWaitingPeriod: PlanWaitingPeriod[];
  rules: Rules[];
  paymentsInfo: PaymentsInfo[];
}
