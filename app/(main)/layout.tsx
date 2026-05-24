import { getGenres } from "@/lib/tmdb/genres";
import { Header } from "@/components/layout/Header";
import { Overlay } from "@/components/layout/Overlay";
import { SearchResults } from "@/components/layout/SearchResults";
import { SearchRouteReset } from "@/components/layout/SearchRouteReset";
import { SearchStateProvider } from "@/components/layout/SearchState";
import { ShellProvider } from "@/components/layout/ShellProvider";
import { Sidebar } from "@/components/layout/Sidebar";

export const dynamic = "force-dynamic";

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { genres } = await getGenres();

  return (
    <ShellProvider>
      <SearchStateProvider>
        <SearchRouteReset />
        <div className="flex h-screen flex-col overflow-hidden">
          <Header />
          <div className="relative flex min-h-0 flex-1 lg:grid lg:grid-cols-[var(--sidebar-width)_1fr]">
            <Sidebar genres={genres} />
            <Overlay />
            <main className="content-scroll relative z-1 min-h-0 overflow-y-auto bg-surface pt-[24px] pr-[20px] pb-[48px] pl-[20px] text-on-surface md:px-[24px] lg:rounded-tl-36">
              {children}
            </main>
          </div>
          <SearchResults />
        </div>
      </SearchStateProvider>
    </ShellProvider>
  );
}
