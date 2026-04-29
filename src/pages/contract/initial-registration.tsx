import { useNavigate, useParams } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useContractStore } from "@/stores/contract-store";
import { StepContainer, StepIndicator, StepNavigation } from "@/components/wizard";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { authService } from "@/services/auth-service";

const STEPS = [
  { id: 1, title: "Plano" },
  { id: 2, title: "Cadastro" },
  { id: 3, title: "Dados" },
  { id: 4, title: "Endereço" },
  { id: 5, title: "Dependentes" },
  { id: 6, title: "Documentos" },
  { id: 7, title: "Pagamento" },
];

const registrationSchema = z
  .object({
    name: z.string().min(3, "Nome deve ter pelo menos 3 caracteres"),
    cpfCnpj: z
      .string()
      .min(11, "CPF deve ter 11 dígitos")
      .max(14, "CNPJ deve ter 14 dígitos"),
    email: z.string().email("Email inválido"),
    phone: z.string().min(10, "Celular inválido"),
    password: z
      .string()
      .min(6, "Senha deve ter pelo menos 6 caracteres")
      .regex(/[a-zA-Z]/, "Senha deve conter pelo menos uma letra")
      .regex(/[0-9]/, "Senha deve conter pelo menos um número"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Senhas não conferem",
    path: ["confirmPassword"],
  });

type RegistrationFormData = z.infer<typeof registrationSchema>;

function InitialRegistrationPage() {
  const { planSlug } = useParams<{ planSlug: string }>();
  const navigate = useNavigate();
  const { setCurrentStep, setInitialRegistration, initialRegistration } =
    useContractStore();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Phone verification state
  const [phoneCodeSent, setPhoneCodeSent] = useState(false);
  const [phoneCode, setPhoneCode] = useState("");
  const [phoneVerified, setPhoneVerified] = useState(initialRegistration.phoneVerified);
  const [isSendingPhoneCode, setIsSendingPhoneCode] = useState(false);
  const [isVerifyingPhoneCode, setIsVerifyingPhoneCode] = useState(false);
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [phoneSuccess, setPhoneSuccess] = useState<string | null>(null);

  // Email verification state
  const [emailCodeSent, setEmailCodeSent] = useState(false);
  const [emailCode, setEmailCode] = useState("");
  const [emailVerified, setEmailVerified] = useState(false);
  const [isSendingEmailCode, setIsSendingEmailCode] = useState(false);
  const [isVerifyingEmailCode, setIsVerifyingEmailCode] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [emailSuccess, setEmailSuccess] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
  } = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      name: initialRegistration.name,
      cpfCnpj: initialRegistration.cpfCnpj,
      email: initialRegistration.email,
      phone: initialRegistration.phone,
      password: initialRegistration.password,
      confirmPassword: "",
    },
  });

  useEffect(() => {
    setCurrentStep(2);
  }, [setCurrentStep]);

  // Phone verification handlers
  const handleSendPhoneCode = async () => {
    setPhoneError(null);
    setPhoneSuccess(null);
    setIsSendingPhoneCode(true);

    try {
      const phone = watch("phone");
      if (!phone || phone.length < 10) {
        setPhoneError("Informe um celular válido");
        setIsSendingPhoneCode(false);
        return;
      }

      const result = await authService.sendPhoneOtp(phone);

      if (result.success) {
        setPhoneCodeSent(true);
        setPhoneSuccess(result.message);
      } else {
        setPhoneError(result.error || result.message);
      }
    } catch {
      setPhoneError("Erro ao enviar código SMS. Tente novamente.");
    } finally {
      setIsSendingPhoneCode(false);
    }
  };

  const handleVerifyPhoneCode = async () => {
    if (!phoneCode || phoneCode.length < 6) {
      setPhoneError("Digite o código de 6 dígitos");
      return;
    }

    setPhoneError(null);
    setIsVerifyingPhoneCode(true);

    try {
      const phone = watch("phone");
      const result = await authService.verifyPhoneOtp(phone, phoneCode);

      if (result.success) {
        setPhoneVerified(true);
        setPhoneSuccess(result.message);
      } else {
        setPhoneError(result.error || result.message);
      }
    } catch {
      setPhoneError("Erro ao verificar código. Tente novamente.");
    } finally {
      setIsVerifyingPhoneCode(false);
    }
  };

  // Email verification handlers
  const handleSendEmailCode = async () => {
    setEmailError(null);
    setEmailSuccess(null);
    setIsSendingEmailCode(true);

    try {
      const email = watch("email");
      if (!email) {
        setEmailError("Informe um email válido");
        setIsSendingEmailCode(false);
        return;
      }

      const result = await authService.sendEmailOtp(email);

      if (result.success) {
        setEmailCodeSent(true);
        setEmailSuccess(result.message);
      } else {
        setEmailError(result.error || result.message);
      }
    } catch {
      setEmailError("Erro ao enviar código por email. Tente novamente.");
    } finally {
      setIsSendingEmailCode(false);
    }
  };

  const handleVerifyEmailCode = async () => {
    if (!emailCode || emailCode.length < 6) {
      setEmailError("Digite o código de 6 dígitos");
      return;
    }

    setEmailError(null);
    setIsVerifyingEmailCode(true);

    try {
      const email = watch("email");
      const result = await authService.verifyEmailOtp(email, emailCode);

      if (result.success) {
        setEmailVerified(true);
        setEmailSuccess(result.message);
      } else {
        setEmailError(result.error || result.message);
      }
    } catch {
      setEmailError("Erro ao verificar código. Tente novamente.");
    } finally {
      setIsVerifyingEmailCode(false);
    }
  };

  const onSubmit = (data: RegistrationFormData) => {
    if (!phoneVerified) {
      setPhoneError("Por favor, verifique seu celular antes de continuar");
      return;
    }
    if (!emailVerified) {
      setEmailError("Por favor, verifique seu email antes de continuar");
      return;
    }

    setInitialRegistration({
      name: data.name,
      cpfCnpj: data.cpfCnpj,
      email: data.email,
      phone: data.phone,
      password: data.password,
      phoneVerified: true,
    });
    navigate(`/contract/${planSlug}/personal-data`);
  };

  const handlePrev = () => {
    navigate(`/contract/${planSlug}`);
  };

  return (
    <div className="space-y-6">
      <StepIndicator steps={STEPS} currentStep={2} />

      <StepContainer
        title="Cadastro do Usuário"
        description="Informe os dados abaixo para que possamos começar"
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          <Card className="space-y-4 p-4 sm:p-6">
            <div className="space-y-2">
              <Label htmlFor="name">Nome *</Label>
              <Input
                id="name"
                placeholder="Seu nome completo"
                {...register("name")}
                className={errors.name ? "border-red-500" : ""}
              />
              {errors.name && (
                <p className="text-sm text-red-500">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="cpfCnpj">CPF/CNPJ *</Label>
              <Input
                id="cpfCnpj"
                placeholder="Somente números"
                {...register("cpfCnpj")}
                className={errors.cpfCnpj ? "border-red-500" : ""}
              />
              {errors.cpfCnpj && (
                <p className="text-sm text-red-500">{errors.cpfCnpj.message}</p>
              )}
            </div>

            {/* Phone Verification Section */}
            <div className="space-y-3 rounded-lg border p-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Celular *</Label>
                <div className="flex gap-2">
                  <Input
                    id="phone"
                    placeholder="62991595089"
                    {...register("phone")}
                    className={errors.phone ? "border-red-500" : ""}
                    disabled={phoneVerified}
                  />
                  {phoneVerified ? (
                    <div className="flex items-center gap-2 rounded-md bg-green-100 px-3 text-green-700">
                      <CheckCircle2 className="size-4" />
                      <span className="text-sm">Verificado</span>
                    </div>
                  ) : (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleSendPhoneCode}
                      disabled={isSendingPhoneCode || phoneCodeSent}
                    >
                      {isSendingPhoneCode ? (
                        <Loader2 className="size-4 animate-spin" />
                      ) : phoneCodeSent ? (
                        "Reenvar SMS"
                      ) : (
                        "Enviar SMS"
                      )}
                    </Button>
                  )}
                </div>
                {errors.phone && (
                  <p className="text-sm text-red-500">{errors.phone.message}</p>
                )}
              </div>

              {phoneCodeSent && !phoneVerified && (
                <div className="space-y-2 rounded-lg border border-blue-200 bg-blue-50 p-3">
                  <p className="text-sm text-blue-800">
                    Enviamos um código SMS para validar seu celular.
                  </p>
                  <div className="flex gap-2">
                    <Input
                      id="phoneCode"
                      placeholder="000000"
                      value={phoneCode}
                      onChange={(e) => setPhoneCode(e.target.value.replace(/\D/g, ""))}
                      maxLength={6}
                      className="max-w-32 text-center text-lg tracking-widest"
                    />
                    <Button
                      type="button"
                      onClick={handleVerifyPhoneCode}
                      disabled={isVerifyingPhoneCode || phoneCode.length < 6}
                    >
                      {isVerifyingPhoneCode ? (
                        <Loader2 className="size-4 animate-spin" />
                      ) : (
                        "Verificar"
                      )}
                    </Button>
                  </div>
                </div>
              )}

              {phoneError && (
                <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-2 text-sm text-red-700">
                  <AlertCircle className="size-4 shrink-0" />
                  {phoneError}
                </div>
              )}

              {phoneSuccess && !phoneError && (
                <div className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 p-2 text-sm text-green-700">
                  <CheckCircle2 className="size-4 shrink-0" />
                  {phoneSuccess}
                </div>
              )}
            </div>

            {/* Email Verification Section */}
            <div className="space-y-3 rounded-lg border p-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <div className="flex gap-2">
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    {...register("email")}
                    className={errors.email ? "border-red-500" : ""}
                    disabled={emailVerified}
                  />
                  {emailVerified ? (
                    <div className="flex items-center gap-2 rounded-md bg-green-100 px-3 text-green-700">
                      <CheckCircle2 className="size-4" />
                      <span className="text-sm">Verificado</span>
                    </div>
                  ) : (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleSendEmailCode}
                      disabled={isSendingEmailCode || emailCodeSent}
                    >
                      {isSendingEmailCode ? (
                        <Loader2 className="size-4 animate-spin" />
                      ) : emailCodeSent ? (
                        "Reenviar"
                      ) : (
                        "Enviar código"
                      )}
                    </Button>
                  )}
                </div>
                {errors.email && (
                  <p className="text-sm text-red-500">{errors.email.message}</p>
                )}
              </div>

              {emailCodeSent && !emailVerified && (
                <div className="space-y-2 rounded-lg border border-blue-200 bg-blue-50 p-3">
                  <p className="text-sm text-blue-800">
                    Enviamos um código para seu email. Verifique também a caixa de spam.
                  </p>
                  <div className="flex gap-2">
                    <Input
                      id="emailCode"
                      placeholder="000000"
                      value={emailCode}
                      onChange={(e) => setEmailCode(e.target.value.replace(/\D/g, ""))}
                      maxLength={6}
                      className="max-w-32 text-center text-lg tracking-widest"
                    />
                    <Button
                      type="button"
                      onClick={handleVerifyEmailCode}
                      disabled={isVerifyingEmailCode || emailCode.length < 6}
                    >
                      {isVerifyingEmailCode ? (
                        <Loader2 className="size-4 animate-spin" />
                      ) : (
                        "Verificar"
                      )}
                    </Button>
                  </div>
                </div>
              )}

              {emailError && (
                <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-2 text-sm text-red-700">
                  <AlertCircle className="size-4 shrink-0" />
                  {emailError}
                </div>
              )}

              {emailSuccess && !emailError && (
                <div className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 p-2 text-sm text-green-700">
                  <CheckCircle2 className="size-4 shrink-0" />
                  {emailSuccess}
                </div>
              )}
            </div>

            <div className="space-y-2 border-t pt-4">
              <p className="text-sm text-muted-foreground">
                Informe uma senha de acesso a plataforma. Ela precisa ter no mínimo 6
                dígitos contendo pelo menos uma letra e um número.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="password">Senha *</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••"
                    {...register("password")}
                    className={errors.password ? "border-red-500 pr-10" : "pr-10"}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  >
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-sm text-red-500">{errors.password.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirmação da senha *</Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="••••••"
                    {...register("confirmPassword")}
                    className={errors.confirmPassword ? "border-red-500 pr-10" : "pr-10"}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="text-sm text-red-500">{errors.confirmPassword.message}</p>
                )}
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

export { InitialRegistrationPage };
