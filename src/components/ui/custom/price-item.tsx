import { cn } from "@/lib/utils";
import { Item, ItemDescription } from "@components/ui/item";
import { itemVariants } from "@components/ui/item";
import type { VariantProps } from "class-variance-authority";

interface PriceItem {
  label: string;
  value: string;
  period?: string;
}

type PriceItemProps = React.ComponentProps<"div"> & {
  data: PriceItem;
} & VariantProps<typeof itemVariants>;

function PriceItem({
  data,
  className,
  variant = "default",
  size = "default",
  ...props
}: PriceItemProps) {
  return (
    <Item
      className={cn(
        "flex flex-wrap justify-between items-start gap-1 sm:gap-2 w-full text-left",
        "wrap-break-word whitespace-normal",
        itemVariants({
          variant,
          size,
          className,
        }),
      )}
      {...props}
    >
      <ItemDescription className="flex-1 text-sm sm:text-base font-semibold leading-snug text-gray-800 max-w-[80%]">
        {data.label}
      </ItemDescription>

      <ItemDescription className="text-sm sm:text-base font-bold text-gray-900 text-right shrink-0">
        {data.value}
        {data.period ? "/" + data.period : null}
      </ItemDescription>
    </Item>
  );
}

export { PriceItem };
