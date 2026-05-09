import Header from "@/components/ui/header";

export default function ApplyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />

      <main className="grow">{children}</main>

      <footer className="bg-white">
        <div className="mx-auto max-w-[1100px] px-6">
          <div className="flex flex-col items-start gap-3 border-t border-gray-200 py-6 text-xs text-gray-400 sm:flex-row sm:items-center sm:justify-between">
            <p>&copy; 2025 RepLink. Registered in England &amp; Wales.</p>
            <nav className="flex flex-wrap gap-x-5 gap-y-1">
              <a className="transition hover:text-gray-700" href="/privacy-policy">
                Privacy Policy
              </a>
              <a className="transition hover:text-gray-700" href="/terms">
                Terms &amp; Conditions
              </a>
              <a className="transition hover:text-gray-700" href="/cookies">
                Cookie Policy
              </a>
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}
