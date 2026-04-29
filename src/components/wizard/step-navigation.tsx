import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";

interface StepNavigationProps {
  onNext?: () => void;
  onPrev?: () => void;
  showPrev?: boolean;
  showNext?: boolean;
  nextLabel?: string;
  prevLabel?: string;
  isLoading?: boolean;
  isNextDisabled?: boolean;
  className?: string;
}

function StepNavigation({
  onNext,
  onPrev,
  showPrev = true,
  showNext = true,
  nextLabel = "Continuar",
  prevLabel = "Voltar",
  isLoading = false,
  isNextDisabled = false,
  className,
}: StepNavigationProps) {
  return (
    <div
      className={cn(
        "flex w-full items-center gap-4",
        showPrev ? "justify-between" : "justify-end",
        className,
      )}
    >
      {showPrev && (
        <Button
          type="button"
          variant="outline"
          onClick={onPrev}
          disabled={isLoading}
          className="gap-2"
        >
          <ArrowLeft className="size-4" />
          {prevLabel}
        </Button>
      )}

      {showNext && (
        <Button
          type="submit"
          onClick={onNext}
          disabled={isLoading || isNextDisabled}
          className="gap-2 bg-green-600 hover:bg-green-700"
        >
          {isLoading ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Aguarde...
            </>
          ) : (
            <>
              {nextLabel}
              <ArrowRight className="size-4" />
            </>
          )}
        </Button>
      )}
    </div>
  );
}

export { StepNavigation };
