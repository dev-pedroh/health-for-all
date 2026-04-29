import { cn } from "@/lib/utils";

interface StepContainerProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

function StepContainer({
  title,
  description,
  children,
  className,
}: StepContainerProps) {
  return (
    <div className={cn("w-full", className)}>
      <div className="mb-6 text-center sm:mb-8">
        <h1 className="text-xl font-bold text-foreground sm:text-2xl">
          {title}
        </h1>
        {description && (
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            {description}
          </p>
        )}
      </div>

      <div className="mx-auto w-full max-w-2xl">{children}</div>
    </div>
  );
}

export { StepContainer };
