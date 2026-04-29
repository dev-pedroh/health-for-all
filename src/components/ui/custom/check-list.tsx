import { cn } from "@/lib/utils";
import { ItemGroup, ItemMedia } from "@components/ui/item";
import { Check } from "lucide-react";

interface ItemDescription {
  title: string;
  description: string;
}

type CheckItemListProps = React.ComponentProps<"li"> & ItemDescription;

function CheckItemList({
  title,
  description,
  className,
  ...props
}: CheckItemListProps) {
  return (
    <li
      data-slot="check-item-list"
      className={cn(
        "text-muted-foreground font-normal",
        "[&>a:hover]:text-primary [&>a]:underline [&>a]:underline-offset-4",
        className,
      )}
      {...props}
    >
      <b>{title}</b>
      {title ? ":" : undefined} {description}
    </li>
  );
}

type CheckListProps = React.ComponentProps<"ul"> & {
  data: ItemDescription[];
};

function CheckList({ data, className, ...props }: CheckListProps) {
  return (
    <ul data-slot="check-list" className={cn("", className)} {...props}>
      {data.map((item, index) => (
        <ItemGroup key={index} className="gap-2 items-start">
          <ItemMedia>
            <Check className="text-green-600 size-5 stroke-2" />
          </ItemMedia>
          <CheckItemList
            key={index}
            title={item.title}
            description={item.description}
            className="pb-2"
          />
        </ItemGroup>
      ))}
    </ul>
  );
}

export { CheckList, CheckItemList };
