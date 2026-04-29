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
import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";

const STEPS = [
  { id: 1, title: "Plano" },
  { id: 2, title: "Cadastro" },
  { id: 3, title: "Dados" },
  { id: 4, title: "Endereço" },
  { id: 5, title: "Dependentes" },
  { id: 6, title: "Documentos" },
  { id: 7, title: "Pagamento" },
];

const addressSchema = z.object({
  addressType: z.string(),
  zipCode: z.string().min(8, "CEP inválido"),
  streetType: z.string(),
  street: z.string().min(1, "Logradouro é obrigatório"),
  number: z.string().min(1, "Número é obrigatório"),
  complement: z.string().optional(),
  neighborhood: z.string().min(1, "Bairro é obrigatório"),
  city: z.string().min(1, "Cidade é obrigatória"),
  state: z.string().min(2, "UF é obrigatório"),
  phones: z.array(z.object({ value: z.string() })).min(1),
  emails: z.array(z.object({ value: z.string() })).min(1),
});

type AddressFormData = z.infer<typeof addressSchema>;

function AddressPage() {
  const { planSlug } = useParams<{ planSlug: string }>();
  const navigate = useNavigate();
  const { setCurrentStep, setAddress, address, initialRegistration } =
    useContractStore();
  const [isLoadingZipCode, setIsLoadingZipCode] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    control,
    setValue,
    watch,
  } = useForm<AddressFormData>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      addressType: address.addressType || "residential",
      zipCode: address.zipCode,
      streetType: address.streetType || "street",
      street: address.street,
      number: address.number,
      complement: address.complement,
      neighborhood: address.neighborhood,
      city: address.city,
      state: address.state,
      phones:
        address.phones.length > 0
          ? address.phones.map((t) => ({ value: t }))
          : [{ value: initialRegistration.phone }],
      emails:
        address.emails.length > 0
          ? address.emails.map((e) => ({ value: e }))
          : [{ value: initialRegistration.email }],
    },
  });

  const {
    fields: phoneFields,
    append: appendPhone,
    remove: removePhone,
  } = useFieldArray({ control, name: "phones" });

  const {
    fields: emailFields,
    append: appendEmail,
    remove: removeEmail,
  } = useFieldArray({ control, name: "emails" });

  useEffect(() => {
    setCurrentStep(4);
  }, [setCurrentStep]);

  const zipCodeValue = watch("zipCode");

  const fetchZipCode = async () => {
    if (zipCodeValue && zipCodeValue.length >= 8) {
      setIsLoadingZipCode(true);
      try {
        const cleanZipCode = zipCodeValue.replace(/\D/g, "");
        const response = await fetch(`https://viacep.com.br/ws/${cleanZipCode}/json/`);
        const data = await response.json();

        if (!data.erro) {
          setValue("street", data.logradouro || "");
          setValue("neighborhood", data.bairro || "");
          setValue("city", data.localidade || "");
          setValue("state", data.uf || "");
        }
      } catch (error) {
        console.error("Error fetching zip code:", error);
      } finally {
        setIsLoadingZipCode(false);
      }
    }
  };

  const onSubmit = (data: AddressFormData) => {
    setAddress({
      ...data,
      phones: data.phones.map((t) => t.value),
      emails: data.emails.map((e) => e.value),
    });
    navigate(`/contract/${planSlug}/dependents`);
  };

  const handlePrev = () => {
    navigate(`/contract/${planSlug}/personal-data`);
  };

  return (
    <div className="space-y-6">
      <StepIndicator steps={STEPS} currentStep={4} />

      <StepContainer
        title="Nos informe seu melhor endereço"
        description="Precisamos do seu endereço para envio de correspondências"
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          <Card className="space-y-4 p-4 sm:p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="addressType">Tipo de endereço</Label>
                <select
                  id="addressType"
                  {...register("addressType")}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="residential">Residencial</option>
                  <option value="commercial">Comercial</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="zipCode">CEP *</Label>
                <div className="flex gap-2">
                  <Input
                    id="zipCode"
                    {...register("zipCode")}
                    placeholder="00000-000"
                    className={errors.zipCode ? "border-red-500" : ""}
                    onBlur={fetchZipCode}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={fetchZipCode}
                    disabled={isLoadingZipCode}
                  >
                    {isLoadingZipCode ? "..." : "Buscar"}
                  </Button>
                </div>
                {errors.zipCode && (
                  <p className="text-sm text-red-500">{errors.zipCode.message}</p>
                )}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-4">
              <div className="space-y-2">
                <Label htmlFor="streetType">Tipo</Label>
                <select
                  id="streetType"
                  {...register("streetType")}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="street">Rua</option>
                  <option value="avenue">Avenida</option>
                  <option value="alley">Travessa</option>
                  <option value="lane">Alameda</option>
                  <option value="square">Praça</option>
                </select>
              </div>

              <div className="space-y-2 sm:col-span-3">
                <Label htmlFor="street">Endereço *</Label>
                <Input
                  id="street"
                  {...register("street")}
                  placeholder="Logradouro"
                  className={errors.street ? "border-red-500" : ""}
                />
                {errors.street && (
                  <p className="text-sm text-red-500">{errors.street.message}</p>
                )}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="number">Número *</Label>
                <Input
                  id="number"
                  {...register("number")}
                  className={errors.number ? "border-red-500" : ""}
                />
                {errors.number && (
                  <p className="text-sm text-red-500">{errors.number.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="complement">Complemento</Label>
                <Input id="complement" {...register("complement")} />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="neighborhood">Bairro *</Label>
                <Input
                  id="neighborhood"
                  {...register("neighborhood")}
                  className={errors.neighborhood ? "border-red-500" : ""}
                />
                {errors.neighborhood && (
                  <p className="text-sm text-red-500">{errors.neighborhood.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="city">Cidade *</Label>
                <Input
                  id="city"
                  {...register("city")}
                  className={errors.city ? "border-red-500" : ""}
                />
                {errors.city && (
                  <p className="text-sm text-red-500">{errors.city.message}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="state">UF *</Label>
              <Input
                id="state"
                {...register("state")}
                maxLength={2}
                className={`w-20 uppercase ${errors.state ? "border-red-500" : ""}`}
              />
              {errors.state && (
                <p className="text-sm text-red-500">{errors.state.message}</p>
              )}
            </div>

            <div className="grid gap-4 border-t pt-4 sm:grid-cols-2">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Telefones *</Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => appendPhone({ value: "" })}
                  >
                    <Plus className="size-4" />
                  </Button>
                </div>
                {phoneFields.map((field, index) => (
                  <div key={field.id} className="flex gap-2">
                    <Input
                      {...register(`phones.${index}.value`)}
                      placeholder="(00) 00000-0000"
                      disabled={index === 0}
                    />
                    {index > 0 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => removePhone(index)}
                      >
                        <Trash2 className="size-4 text-red-500" />
                      </Button>
                    )}
                  </div>
                ))}
                <p className="text-xs text-muted-foreground">
                  Novos campos só serão liberados após clicar no (+)
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Email *</Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => appendEmail({ value: "" })}
                  >
                    <Plus className="size-4" />
                  </Button>
                </div>
                {emailFields.map((field, index) => (
                  <div key={field.id} className="flex gap-2">
                    <Input
                      {...register(`emails.${index}.value`)}
                      placeholder="email@exemplo.com"
                      disabled={index === 0}
                    />
                    {index > 0 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => removeEmail(index)}
                      >
                        <Trash2 className="size-4 text-red-500" />
                      </Button>
                    )}
                  </div>
                ))}
                <p className="text-xs text-muted-foreground">
                  Novos campos só serão liberados após clicar no (+)
                </p>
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

export { AddressPage };
