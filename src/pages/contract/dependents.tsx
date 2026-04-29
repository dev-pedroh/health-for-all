import { useNavigate, useParams } from "react-router";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useContractStore } from "@/stores/contract-store";
import { StepContainer, StepIndicator, StepNavigation } from "@/components/wizard";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";
import { Plus, Trash2, Users } from "lucide-react";

const STEPS = [
  { id: 1, title: "Plano" },
  { id: 2, title: "Cadastro" },
  { id: 3, title: "Dados" },
  { id: 4, title: "Endereço" },
  { id: 5, title: "Dependentes" },
  { id: 6, title: "Documentos" },
  { id: 7, title: "Pagamento" },
];

const dependentSchema = z.object({
  name: z.string().min(3, "Nome deve ter pelo menos 3 caracteres"),
  relationship: z.string().min(1, "Parentesco é obrigatório"),
  cpf: z.string().min(11, "CPF inválido"),
  birthDate: z.string().min(1, "Data de nascimento é obrigatória"),
  gender: z.enum(["F", "M"]),
});

const dependentsFormSchema = z.object({
  dependents: z.array(dependentSchema),
});

type DependentsFormData = z.infer<typeof dependentsFormSchema>;

function DependentsPage() {
  const { planSlug } = useParams<{ planSlug: string }>();
  const navigate = useNavigate();
  const { setCurrentStep, dependents, planType } = useContractStore();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    control,
  } = useForm<DependentsFormData>({
    resolver: zodResolver(dependentsFormSchema),
    defaultValues: {
      dependents: dependents.length > 0 ? dependents : [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "dependents",
  });

  useEffect(() => {
    setCurrentStep(5);
  }, [setCurrentStep]);

  const onSubmit = (data: DependentsFormData) => {
    useContractStore.setState({ dependents: data.dependents });
    navigate(`/contract/${planSlug}/documents`);
  };

  const handlePrev = () => {
    navigate(`/contract/${planSlug}/address`);
  };

  const handleSkip = () => {
    navigate(`/contract/${planSlug}/documents`);
  };

  const addNewDependent = () => {
    append({
      name: "",
      relationship: "",
      cpf: "",
      birthDate: "",
      gender: "M",
    });
  };

  return (
    <div className="space-y-6">
      <StepIndicator steps={STEPS} currentStep={5} />

      <StepContainer
        title="Adicione seus dependentes"
        description="Cônjuge e/ou dependentes legais menores de 21 anos. *Até 3 dependentes inclusos nos planos 'familiar'."
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          {fields.length === 0 ? (
            <Card className="flex flex-col items-center justify-center gap-4 p-8 text-center">
              <Users className="size-16 text-muted-foreground" />
              <div>
                <h3 className="text-lg font-semibold">Nenhum dependente adicionado</h3>
                <p className="text-sm text-muted-foreground">
                  Clique no botão abaixo para adicionar dependentes ao seu plano
                </p>
              </div>
              <Button type="button" onClick={addNewDependent} className="gap-2">
                <Plus className="size-4" />
                Adicionar Dependente
              </Button>
            </Card>
          ) : (
            <div className="space-y-4">
              {fields.map((field, index) => (
                <Card key={field.id} className="relative space-y-4 p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">Dependente {index + 1}</h3>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => remove(index)}
                      className="text-red-500 hover:text-red-600"
                    >
                      <Trash2 className="mr-1 size-4" />
                      Remover
                    </Button>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor={`dependents.${index}.name`}>Nome *</Label>
                    <Input
                      {...register(`dependents.${index}.name`)}
                      placeholder="Nome completo do dependente"
                      className={
                        errors.dependents?.[index]?.name ? "border-red-500" : ""
                      }
                    />
                    {errors.dependents?.[index]?.name && (
                      <p className="text-sm text-red-500">
                        {errors.dependents[index]?.name?.message}
                      </p>
                    )}
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor={`dependents.${index}.relationship`}>
                        Parentesco *
                      </Label>
                      <select
                        {...register(`dependents.${index}.relationship`)}
                        className={`flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ${
                          errors.dependents?.[index]?.relationship
                            ? "border-red-500"
                            : ""
                        }`}
                      >
                        <option value="">Selecione...</option>
                        <option value="spouse">Cônjuge</option>
                        <option value="child">Filho(a)</option>
                        <option value="stepchild">Enteado(a)</option>
                        <option value="father">Pai</option>
                        <option value="mother">Mãe</option>
                        <option value="parent_in_law">Sogro(a)</option>
                      </select>
                      {errors.dependents?.[index]?.relationship && (
                        <p className="text-sm text-red-500">
                          {errors.dependents[index]?.relationship?.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor={`dependents.${index}.cpf`}>CPF *</Label>
                      <Input
                        {...register(`dependents.${index}.cpf`)}
                        placeholder="000.000.000-00"
                        className={
                          errors.dependents?.[index]?.cpf ? "border-red-500" : ""
                        }
                      />
                      {errors.dependents?.[index]?.cpf && (
                        <p className="text-sm text-red-500">
                          {errors.dependents[index]?.cpf?.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor={`dependents.${index}.birthDate`}>
                        Data de Nascimento *
                      </Label>
                      <Input
                        type="date"
                        {...register(`dependents.${index}.birthDate`)}
                        className={
                          errors.dependents?.[index]?.birthDate
                            ? "border-red-500"
                            : ""
                        }
                      />
                      {errors.dependents?.[index]?.birthDate && (
                        <p className="text-sm text-red-500">
                          {errors.dependents[index]?.birthDate?.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label>Sexo *</Label>
                      <div className="flex gap-4 pt-2">
                        <label className="flex items-center gap-2">
                          <input
                            type="radio"
                            value="F"
                            {...register(`dependents.${index}.gender`)}
                            className="size-4"
                          />
                          Feminino
                        </label>
                        <label className="flex items-center gap-2">
                          <input
                            type="radio"
                            value="M"
                            {...register(`dependents.${index}.gender`)}
                            className="size-4"
                          />
                          Masculino
                        </label>
                      </div>
                    </div>
                  </div>

                  {index >= 3 && (
                    <p className="text-sm text-amber-600">
                      * Este dependente terá custo adicional de R$ 65,90/mês
                    </p>
                  )}
                </Card>
              ))}

              <Button
                type="button"
                variant="outline"
                onClick={addNewDependent}
                className="w-full gap-2"
              >
                <Plus className="size-4" />
                Adicionar outro dependente
              </Button>
            </div>
          )}

          <div className="mt-8">
            <StepNavigation
              onPrev={handlePrev}
              nextLabel={fields.length === 0 ? "Pular" : "Continuar"}
              onNext={fields.length === 0 ? handleSkip : undefined}
              isLoading={isSubmitting}
            />
          </div>
        </form>
      </StepContainer>
    </div>
  );
}

export { DependentsPage };
