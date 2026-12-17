import { BookOpen } from "lucide-react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

const links = [{ href: "/terms", label: "전체 용어", icon: BookOpen }];

export default function TermsLayout({ children }: LayoutProps<"/terms">) {
  return (
    <>
      <SiteHeader links={links} />
      <main id="main" tabIndex={-1} className="page-width flex flex-1 flex-col gap-6 py-6">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
