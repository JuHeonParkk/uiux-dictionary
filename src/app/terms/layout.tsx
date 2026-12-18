import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export default function TermsLayout({ children }: LayoutProps<"/terms">) {
  return (
    <>
      <SiteHeader section="terms" />
      <main id="main" tabIndex={-1} className="page-width flex flex-1 flex-col gap-6 py-6">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
