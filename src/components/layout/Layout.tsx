import { Sidebar } from "./Sidebar";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen w-full bg-background relative overflow-hidden">
      {/* Decorative background glow (Windsurf logic) */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-secondary/40 blur-[100px] pointer-events-none" />

      {/* Sidebar */}
      <aside className="fixed left-0 top-0 z-30 hidden h-screen w-64 md:block">
        <Sidebar />
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 transition-all md:pl-64">
        <div className="mx-auto max-w-7xl p-4 md:p-8 pt-8">
          {children}
        </div>
      </main>
    </div>
  );
}
