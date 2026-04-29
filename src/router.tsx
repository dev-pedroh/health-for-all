import { createBrowserRouter } from "react-router";
import { App } from "./App";
import { ContractLayout } from "./layouts/contract-layout";
import {
  PlanSummaryPage,
  InitialRegistrationPage,
  PersonalDataPage,
  AddressPage,
  DependentsPage,
  DocumentsPage,
  PaymentPage,
} from "./pages/contract";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/contract/:planSlug",
    element: <ContractLayout />,
    children: [
      {
        index: true,
        element: <PlanSummaryPage />,
      },
      {
        path: "registration",
        element: <InitialRegistrationPage />,
      },
      {
        path: "personal-data",
        element: <PersonalDataPage />,
      },
      {
        path: "address",
        element: <AddressPage />,
      },
      {
        path: "dependents",
        element: <DependentsPage />,
      },
      {
        path: "documents",
        element: <DocumentsPage />,
      },
      {
        path: "payment",
        element: <PaymentPage />,
      },
    ],
  },
]);

export { router };
