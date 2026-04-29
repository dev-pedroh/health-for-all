import { supabase } from "@/lib/supabase";

export interface AuthResult {
  success: boolean;
  message: string;
  error?: string;
}

export interface PhoneValidation {
  isValid: boolean;
  error?: string;
  formatted?: string;
}

/**
 * Validate Brazilian phone number
 * Must have DDD (2 digits) + number (8-9 digits)
 * Valid DDDs: 11-99 (excluding invalid ones)
 */
export function validateBrazilianPhone(phone: string): PhoneValidation {
  const digits = phone.replace(/\D/g, "");

  // Remove country code if present
  const phoneWithoutCountry = digits.startsWith("55") ? digits.slice(2) : digits;

  // Must have DDD (2) + number (8 or 9)
  if (phoneWithoutCountry.length < 10 || phoneWithoutCountry.length > 11) {
    return {
      isValid: false,
      error: "Telefone deve ter DDD + 8 ou 9 dígitos (ex: 62991595089)",
    };
  }

  const ddd = parseInt(phoneWithoutCountry.slice(0, 2), 10);
  const validDDDs = [
    11, 12, 13, 14, 15, 16, 17, 18, 19, // SP
    21, 22, 24, // RJ
    27, 28, // ES
    31, 32, 33, 34, 35, 37, 38, // MG
    41, 42, 43, 44, 45, 46, // PR
    47, 48, 49, // SC
    51, 53, 54, 55, // RS
    61, // DF
    62, 64, // GO
    63, // TO
    65, 66, // MT
    67, // MS
    68, // AC
    69, // RO
    71, 73, 74, 75, 77, // BA
    79, // SE
    81, 87, // PE
    82, // AL
    83, // PB
    84, // RN
    85, 88, // CE
    86, 89, // PI
    91, 93, 94, // PA
    92, 97, // AM
    95, // RR
    96, // AP
    98, 99, // MA
  ];

  if (!validDDDs.includes(ddd)) {
    return {
      isValid: false,
      error: `DDD ${ddd} inválido. Verifique o número.`,
    };
  }

  // Mobile numbers in Brazil start with 9 and have 9 digits
  const number = phoneWithoutCountry.slice(2);
  if (number.length === 9 && !number.startsWith("9")) {
    return {
      isValid: false,
      error: "Celular deve começar com 9",
    };
  }

  return {
    isValid: true,
    formatted: `+55${phoneWithoutCountry}`,
  };
}

export const authService = {
  /**
   * Send OTP code via SMS to the phone number
   * Phone must be in E.164 format: +5511999999999
   */
  async sendPhoneOtp(phone: string): Promise<AuthResult> {
    try {
      // Validate phone before API call
      const validation = validateBrazilianPhone(phone);
      if (!validation.isValid) {
        return {
          success: false,
          message: "Número de celular inválido",
          error: validation.error,
        };
      }

      const { error } = await supabase.auth.signInWithOtp({
        phone: validation.formatted!,
      });

      if (error) {
        // Handle specific Supabase errors
        let userMessage = "Erro ao enviar código SMS";
        if (error.message.includes("Phone provider") || error.message.includes("not enabled")) {
          userMessage = "SMS não configurado. Use a verificação por email.";
        } else if (error.message.includes("rate limit")) {
          userMessage = "Muitas tentativas. Aguarde alguns minutos.";
        }

        return {
          success: false,
          message: userMessage,
          error: error.message,
        };
      }

      return {
        success: true,
        message: "Código enviado com sucesso!",
      };
    } catch (err) {
      return {
        success: false,
        message: "Erro ao enviar código SMS",
        error: err instanceof Error ? err.message : "Erro desconhecido",
      };
    }
  },

  /**
   * Verify the OTP code sent to the phone
   */
  async verifyPhoneOtp(phone: string, code: string): Promise<AuthResult> {
    try {
      const validation = validateBrazilianPhone(phone);
      if (!validation.isValid) {
        return {
          success: false,
          message: "Número de celular inválido",
          error: validation.error,
        };
      }

      const { error } = await supabase.auth.verifyOtp({
        phone: validation.formatted!,
        token: code,
        type: "sms",
      });

      if (error) {
        return {
          success: false,
          message: "Código inválido ou expirado",
          error: error.message,
        };
      }

      return {
        success: true,
        message: "Telefone verificado com sucesso!",
      };
    } catch (err) {
      return {
        success: false,
        message: "Erro ao verificar código",
        error: err instanceof Error ? err.message : "Erro desconhecido",
      };
    }
  },

  /**
   * Send OTP code via Email
   */
  async sendEmailOtp(email: string): Promise<AuthResult> {
    try {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          shouldCreateUser: true,
        },
      });

      if (error) {
        return {
          success: false,
          message: "Erro ao enviar código por email",
          error: error.message,
        };
      }

      return {
        success: true,
        message: "Código enviado para seu email!",
      };
    } catch (err) {
      return {
        success: false,
        message: "Erro ao enviar código por email",
        error: err instanceof Error ? err.message : "Erro desconhecido",
      };
    }
  },

  /**
   * Verify the OTP code sent to the email
   */
  async verifyEmailOtp(email: string, code: string): Promise<AuthResult> {
    try {
      const { error } = await supabase.auth.verifyOtp({
        email,
        token: code,
        type: "email",
      });

      if (error) {
        return {
          success: false,
          message: "Código inválido ou expirado",
          error: error.message,
        };
      }

      return {
        success: true,
        message: "Email verificado com sucesso!",
      };
    } catch (err) {
      return {
        success: false,
        message: "Erro ao verificar código",
        error: err instanceof Error ? err.message : "Erro desconhecido",
      };
    }
  },

  /**
   * Sign up with email and password
   */
  async signUpWithEmail(
    email: string,
    password: string,
  ): Promise<AuthResult> {
    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) {
        return {
          success: false,
          message: "Erro ao criar conta",
          error: error.message,
        };
      }

      return {
        success: true,
        message: "Conta criada! Verifique seu email para confirmar.",
      };
    } catch (err) {
      return {
        success: false,
        message: "Erro ao criar conta",
        error: err instanceof Error ? err.message : "Erro desconhecido",
      };
    }
  },

  /**
   * Sign out the current user
   */
  async signOut(): Promise<void> {
    await supabase.auth.signOut();
  },

  /**
   * Get current session
   */
  async getSession() {
    const { data } = await supabase.auth.getSession();
    return data.session;
  },
};

