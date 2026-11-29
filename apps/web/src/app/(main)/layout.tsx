import { Header } from "@/components/Header";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen min-w-0 bg-bg0 text-text0">
      <Header />
      <main className="mx-auto min-w-0 max-w-7xl px-3 py-5 sm:px-5 sm:py-8">{children}</main>
    </div>
  );
}
