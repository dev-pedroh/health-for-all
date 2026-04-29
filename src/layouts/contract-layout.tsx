import { Outlet } from "react-router";

function ContractLayout() {
  return (
    <div className="flex min-h-svh w-full flex-col bg-background-main">
      <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-backdrop-filter:bg-white/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <img
              src="/logo.svg"
              alt="Saúde Para Todos"
              className="h-10 w-auto"
            />
          </div>
          <div className="text-sm text-muted-foreground">
            Contratação Segura
          </div>
        </div>
      </header>

      <main className="flex-1">
        <div className="container mx-auto px-4 py-6 md:py-10">
          <Outlet />
        </div>
      </main>

      <footer className="border-t bg-white py-4">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Saúde Para Todos. Todos os direitos
          reservados.
        </div>
      </footer>
    </div>
  );
}

export { ContractLayout };
