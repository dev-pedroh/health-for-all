import { IndividualFullLifePage } from "./pages/plans/natural-person/indiduals/individual-full-life";
import { IndividualPlusLifePage } from "./pages/plans/natural-person/indiduals/individual-plus-life";
import { IndividualPresentLifePage } from "./pages/plans/natural-person/indiduals/individual-present-life";
import { IndividualTotalLifePage } from "./pages/plans/natural-person/indiduals/individual-total-life";

function App() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <IndividualPlusLifePage />
    </div>
  );
}

export { App };
