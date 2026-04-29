import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ShoppingCart,
  CalendarClock,
  Stethoscope,
  ClipboardList,
} from "lucide-react";
import { Item, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item";
import { CheckList } from "@/components/ui/custom/check-list";
import { PriceItem } from "@/components/ui/custom/price-item";

type IndividualFullLifeProps = { data: IndividualFullLife } & {
  colorTheme: "full" | "total" | "present" | "plus";
};

function IndividualLifeCard({ colorTheme, data }: IndividualFullLifeProps) {
  const cardHeaderClass = `bg-${colorTheme}-life-800 text-primary-foreground sm:p-3 text-center text-lg sm:text-xl font-bold gap-0`;
  const itemMediaClass = `p-3 bg-${colorTheme}-life-100/30 rounded-full`;
  const iconClass = `size-6 stroke-1.5 text-${colorTheme}-life-900`;
  const itemTitle = `text-lg sm:text-xl font-semibold text-${colorTheme}-life-800`;

  return (
    <Card className="shadow-2xl w-full max-w-full sm:max-w-xl mx-auto gap-0 p-0 pt-4 border rounded-lg">
      <CardHeader className={cardHeaderClass}>Vida Plena Individual</CardHeader>

      <CardContent className="flex flex-col items-center space-y-4 sm:space-y-6 p-2 sm:p-6">
        <Card className="w-full p-3 sm:p-4 rounded-sm shadow-2xl">
          <ItemGroup className="flex flex-row gap-2 sm:gap-4 flex-wrap">
            <ItemMedia
              className={`p-2 sm:p-3 bg-${colorTheme}-life-100/30 rounded-full`}
            >
              <Stethoscope
                className={`size-8 sm:size-10 stroke-1 text-${colorTheme}-life-900`}
              />
            </ItemMedia>
            <Item className="flex-col p-0 gap-1 sm:gap-2 items-start">
              <ItemTitle className={itemTitle}>
                Coberturas - Saúde Para Todos
              </ItemTitle>
              <ItemTitle className="text-base sm:text-lg font-medium text-muted-foreground">
                Titular + 3 Dependentes
              </ItemTitle>
            </Item>
          </ItemGroup>
          <CheckList data={data.descriptionCoverage} />
        </Card>

        <ItemGroup className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 w-full">
          <Card className="p-3 sm:p-4 w-full rounded-sm shadow-2xl gap-4">
            <ItemGroup className="flex items-center gap-4">
              <ItemMedia className={itemMediaClass}>
                <CalendarClock className={iconClass} />
              </ItemMedia>
              <ItemTitle className={itemTitle}>Carências</ItemTitle>
            </ItemGroup>
            <CheckList data={data.planWaitingPeriod} />
          </Card>

          <Card className="p-3 sm:p-4 w-full rounded-sm shadow-2xl gap-4">
            <ItemGroup className="flex items-center gap-4">
              <ItemMedia className={itemMediaClass}>
                <ClipboardList className={iconClass} />
              </ItemMedia>
              <ItemTitle className={itemTitle}>Regras Gerais</ItemTitle>
            </ItemGroup>
            <CheckList data={data.rules} />
          </Card>
        </ItemGroup>

        <Item className="flex justify-center w-full">
          <Button
            size="lg"
            theme={colorTheme}
            className={
              "w-full sm:max-w-3/4 py-2 text-base sm:text-lg font-semibold"
            }
          >
            <ShoppingCart className="mr-2 size-5 sm:size-6" />
            Selecionar Plano
          </Button>
        </Item>

        <ItemGroup className="flex-col w-full gap-2 overflow-hidden">
          {data.paymentsInfo.map((payments, index) => (
            <PriceItem key={index} className="p-0" data={payments} />
          ))}
        </ItemGroup>
      </CardContent>
    </Card>
  );
}

export { IndividualLifeCard };
