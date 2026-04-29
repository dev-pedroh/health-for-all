import { useNavigate, useParams } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useContractStore } from "@/stores/contract-store";
import { StepContainer, StepIndicator, StepNavigation } from "@/components/wizard";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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

const personalDataSchema = z.object({
  fullName: z.string().min(3, "Nome deve ter pelo menos 3 caracteres"),
  cpf: z.string().min(11, "CPF inválido"),
  identityDocument: z.string().optional(),
  issuingAuthority: z.string().optional(),
  issueDate: z.string().optional(),
  birthDate: z.string().min(1, "Data de nascimento é obrigatória"),
  nationality: z.string(),
  birthPlace: z.string().optional(),
  gender: z.enum(["F", "M", ""]),
  motherName: z.string().optional(),
  fatherName: z.string().optional(),
  occupation: z.string().optional(),
  maritalStatus: z.string().optional(),
  spouseName: z.string().optional(),
  receiveSms: z.boolean(),
  receiveEmail: z.boolean(),
  printedBill: z.boolean(),
  receiveNotifications: z.boolean(),
});

type PersonalDataFormData = z.infer<typeof personalDataSchema>;

function PersonalDataPage() {
  const { planSlug } = useParams<{ planSlug: string }>();
  const navigate = useNavigate();
  const { setCurrentStep, setPersonalData, personalData, initialRegistration } =
    useContractStore();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PersonalDataFormData>({
    resolver: zodResolver(personalDataSchema),
    defaultValues: {
      fullName: personalData.fullName || initialRegistration.name,
      cpf: personalData.cpf || initialRegistration.cpfCnpj,
      identityDocument: personalData.identityDocument,
      issuingAuthority: personalData.issuingAuthority,
      issueDate: personalData.issueDate,
      birthDate: personalData.birthDate,
      nationality: personalData.nationality,
      birthPlace: personalData.birthPlace,
      gender: personalData.gender || "",
      motherName: personalData.motherName,
      fatherName: personalData.fatherName,
      occupation: personalData.occupation,
      maritalStatus: personalData.maritalStatus,
      spouseName: personalData.spouseName,
      receiveSms: personalData.receiveSms,
      receiveEmail: personalData.receiveEmail,
      printedBill: personalData.printedBill,
      receiveNotifications: personalData.receiveNotifications,
    },
  });

  useEffect(() => {
    setCurrentStep(3);
  }, [setCurrentStep]);

  const onSubmit = (data: PersonalDataFormData) => {
    setPersonalData(data);
    navigate(`/contract/${planSlug}/address`);
  };

  const handlePrev = () => {
    navigate(`/contract/${planSlug}/registration`);
  };

  return (
    <div className="space-y-6">
      <StepIndicator steps={STEPS} currentStep={3} />

      <StepContainer
        title="Complete seus dados pessoais"
        description="Precisamos de algumas informações adicionais"
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          <Card className="space-y-4 p-4 sm:p-6">
            <div className="space-y-2">
              <Label htmlFor="fullName">Nome completo *</Label>
              <Input
                id="fullName"
                {...register("fullName")}
                className={errors.fullName ? "border-red-500" : ""}
              />
              {errors.fullName && (
                <p className="text-sm text-red-500">{errors.fullName.message}</p>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="cpf">CPF *</Label>
                <Input
                  id="cpf"
                  {...register("cpf")}
                  className={errors.cpf ? "border-red-500" : ""}
                />
                {errors.cpf && (
                  <p className="text-sm text-red-500">{errors.cpf.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="identityDocument">Identidade / CNH</Label>
                <Input id="identityDocument" {...register("identityDocument")} />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="issuingAuthority">Órgão expedidor</Label>
                <Input id="issuingAuthority" {...register("issuingAuthority")} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="issueDate">Data de emissão</Label>
                <Input id="issueDate" type="date" {...register("issueDate")} />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="birthDate">Data de nascimento *</Label>
                <Input
                  id="birthDate"
                  type="date"
                  {...register("birthDate")}
                  className={errors.birthDate ? "border-red-500" : ""}
                />
                {errors.birthDate && (
                  <p className="text-sm text-red-500">{errors.birthDate.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="nationality">Nacionalidade</Label>
                <Input
                  id="nationality"
                  {...register("nationality")}
                  defaultValue="Brasileira"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="birthPlace">Cidade Naturalidade</Label>
                <Input id="birthPlace" {...register("birthPlace")} />
              </div>

              <div className="space-y-2">
                <Label>Sexo</Label>
                <div className="flex gap-4 pt-2">
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      value="F"
                      {...register("gender")}
                      className="size-4"
                    />
                    Feminino
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      value="M"
                      {...register("gender")}
                      className="size-4"
                    />
                    Masculino
                  </label>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="motherName">Nome da mãe</Label>
              <Input id="motherName" {...register("motherName")} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="fatherName">Nome do pai</Label>
              <Input id="fatherName" {...register("fatherName")} />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="occupation">Profissão</Label>
                <select
                  id="occupation"
                  {...register("occupation")}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="">Selecione...</option>
                  <option value="self_employed">Autônomo</option>
                  <option value="entrepreneur">Empresário</option>
                  <option value="public_servant">Funcionário Público</option>
                  <option value="private_employee">Funcionário Privado</option>
                  <option value="retired">Aposentado</option>
                  <option value="student">Estudante</option>
                  <option value="other">Outros</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="maritalStatus">Estado Civil</Label>
                <select
                  id="maritalStatus"
                  {...register("maritalStatus")}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="">Selecione...</option>
                  <option value="single">Solteiro(a)</option>
                  <option value="married">Casado(a)</option>
                  <option value="divorced">Divorciado(a)</option>
                  <option value="widowed">Viúvo(a)</option>
                  <option value="common_law">União Estável</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="spouseName">Cônjuge Nome</Label>
              <Input id="spouseName" {...register("spouseName")} />
            </div>

            <div className="border-t pt-4">
              <p className="mb-4 text-sm font-medium">Preferências de comunicação</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex items-center justify-between rounded-lg border p-3">
                  <span className="text-sm">Deseja receber SMS?</span>
                  <input
                    type="checkbox"
                    {...register("receiveSms")}
                    className="size-5 rounded"
                  />
                </label>

                <label className="flex items-center justify-between rounded-lg border p-3">
                  <span className="text-sm">Deseja receber Email?</span>
                  <input
                    type="checkbox"
                    {...register("receiveEmail")}
                    className="size-5 rounded"
                  />
                </label>

                <label className="flex items-center justify-between rounded-lg border p-3">
                  <span className="text-sm">Deseja boleto impresso?</span>
                  <input
                    type="checkbox"
                    {...register("printedBill")}
                    className="size-5 rounded"
                  />
                </label>

                <label className="flex items-center justify-between rounded-lg border p-3">
                  <span className="text-sm">Deseja receber notificações?</span>
                  <input
                    type="checkbox"
                    {...register("receiveNotifications")}
                    className="size-5 rounded"
                  />
                </label>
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

export { PersonalDataPage };
