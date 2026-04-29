import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface Step {
  id: number;
  title: string;
  description?: string;
}

interface StepIndicatorProps {
  steps: Step[];
  currentStep: number;
  className?: string;
}

function StepIndicator({ steps, currentStep, className }: StepIndicatorProps) {
  return (
    <nav aria-label="Progresso" className={cn("w-full", className)}>
      <ol className="flex items-center justify-between">
        {steps.map((step, index) => {
          const isCompleted = currentStep > step.id;
          const isCurrent = currentStep === step.id;
          const isLast = index === steps.length - 1;

          return (
            <li
              key={step.id}
              className={cn("relative flex-1", !isLast && "pr-4 sm:pr-8")}
            >
              <div className="flex items-center">
                <div
                  className={cn(
                    "relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-all sm:size-10",
                    isCompleted &&
                      "bg-green-600 text-white ring-2 ring-green-600 ring-offset-2",
                    isCurrent &&
                      "bg-primary text-primary-foreground ring-2 ring-primary ring-offset-2",
                    !isCompleted &&
                      !isCurrent &&
                      "bg-muted text-muted-foreground ring-2 ring-muted",
                  )}
                >
                  {isCompleted ? (
                    <Check className="size-4 sm:size-5" />
                  ) : (
                    step.id
                  )}
                </div>

                {!isLast && (
                  <div
                    className={cn(
                      "ml-2 h-0.5 w-full transition-all sm:ml-4",
                      isCompleted ? "bg-green-600" : "bg-muted",
                    )}
                  />
                )}
              </div>

              <div className="mt-2 hidden sm:block">
                <p
                  className={cn(
                    "text-xs font-medium",
                    isCurrent && "text-primary",
                    isCompleted && "text-green-600",
                    !isCurrent && !isCompleted && "text-muted-foreground",
                  )}
                >
                  {step.title}
                </p>
                {step.description && (
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {step.description}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-4 text-center sm:hidden">
        <p className="text-sm font-medium text-primary">
          {steps.find((s) => s.id === currentStep)?.title}
        </p>
        <p className="text-xs text-muted-foreground">
          Passo {currentStep} de {steps.length}
        </p>
      </div>
    </nav>
  );
}

export { StepIndicator };
export type { Step };
