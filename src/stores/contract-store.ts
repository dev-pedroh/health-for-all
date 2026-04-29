import { create } from "zustand";
import { persist } from "zustand/middleware";

export type PlanType = "individual" | "family";
export type PlanLevel = "plus" | "full" | "total" | "present";
export type PersonType = "natural" | "legal";

interface Dependent {
  name: string;
  relationship: string;
  cpf: string;
  birthDate: string;
  gender: "F" | "M";
}

interface ContractState {
  currentStep: number;
  planType: PlanType | null;
  planLevel: PlanLevel | null;
  personType: PersonType | null;

  // Step 2 - Initial Registration
  initialRegistration: {
    name: string;
    cpfCnpj: string;
    email: string;
    country: string;
    phone: string;
    phoneVerified: boolean;
    password: string;
  };

  // Step 3 - Personal Data
  personalData: {
    fullName: string;
    cpf: string;
    identityDocument: string;
    issuingAuthority: string;
    issueDate: string;
    birthDate: string;
    nationality: string;
    birthPlace: string;
    gender: "F" | "M" | "";
    motherName: string;
    fatherName: string;
    occupation: string;
    maritalStatus: string;
    spouseName: string;
    receiveSms: boolean;
    receiveEmail: boolean;
    printedBill: boolean;
    receiveNotifications: boolean;
  };

  // Step 4 - Address
  address: {
    addressType: string;
    zipCode: string;
    streetType: string;
    street: string;
    number: string;
    complement: string;
    neighborhood: string;
    city: string;
    state: string;
    phones: string[];
    emails: string[];
  };

  // Step 5 - Dependents
  dependents: Dependent[];

  // Step 6 - Settings
  settings: {
    dueDay: string;
    notes: string;
  };

  // Actions
  setCurrentStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  setPlan: (type: PlanType, level: PlanLevel, personType: PersonType) => void;
  setInitialRegistration: (data: Partial<ContractState["initialRegistration"]>) => void;
  setPersonalData: (data: Partial<ContractState["personalData"]>) => void;
  setAddress: (data: Partial<ContractState["address"]>) => void;
  addDependent: (dependent: Dependent) => void;
  removeDependent: (index: number) => void;
  updateDependent: (index: number, data: Partial<Dependent>) => void;
  setSettings: (data: Partial<ContractState["settings"]>) => void;
  resetStore: () => void;
}

const initialState = {
  currentStep: 1,
  planType: null,
  planLevel: null,
  personType: null,
  initialRegistration: {
    name: "",
    cpfCnpj: "",
    email: "",
    country: "BR",
    phone: "",
    phoneVerified: false,
    password: "",
  },
  personalData: {
    fullName: "",
    cpf: "",
    identityDocument: "",
    issuingAuthority: "",
    issueDate: "",
    birthDate: "",
    nationality: "Brasileira",
    birthPlace: "",
    gender: "" as const,
    motherName: "",
    fatherName: "",
    occupation: "",
    maritalStatus: "",
    spouseName: "",
    receiveSms: true,
    receiveEmail: true,
    printedBill: false,
    receiveNotifications: true,
  },
  address: {
    addressType: "residential",
    zipCode: "",
    streetType: "street",
    street: "",
    number: "",
    complement: "",
    neighborhood: "",
    city: "",
    state: "",
    phones: [],
    emails: [],
  },
  dependents: [],
  settings: {
    dueDay: "",
    notes: "",
  },
};

export const useContractStore = create<ContractState>()(
  persist(
    (set) => ({
      ...initialState,

      setCurrentStep: (step) => set({ currentStep: step }),

      nextStep: () => set((state) => ({ currentStep: state.currentStep + 1 })),

      prevStep: () =>
        set((state) => ({
          currentStep: Math.max(1, state.currentStep - 1),
        })),

      setPlan: (type, level, personType) =>
        set({ planType: type, planLevel: level, personType: personType }),

      setInitialRegistration: (data) =>
        set((state) => ({
          initialRegistration: { ...state.initialRegistration, ...data },
        })),

      setPersonalData: (data) =>
        set((state) => ({
          personalData: { ...state.personalData, ...data },
        })),

      setAddress: (data) =>
        set((state) => ({
          address: { ...state.address, ...data },
        })),

      addDependent: (dependent) =>
        set((state) => ({
          dependents: [...state.dependents, dependent],
        })),

      removeDependent: (index) =>
        set((state) => ({
          dependents: state.dependents.filter((_, i) => i !== index),
        })),

      updateDependent: (index, data) =>
        set((state) => ({
          dependents: state.dependents.map((dep, i) =>
            i === index ? { ...dep, ...data } : dep,
          ),
        })),

      setSettings: (data) =>
        set((state) => ({
          settings: { ...state.settings, ...data },
        })),

      resetStore: () => set(initialState),
    }),
    {
      name: "contract-storage",
    },
  ),
);
