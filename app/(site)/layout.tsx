import { JsonLd } from "@/components/seo/json-ld";
import { SiteHeader } from "@/components/shared/site-header";
import { SiteFooter } from "@/components/shared/site-footer";
import { SiteGuide } from "@/components/shared/site-guide";
import { getContacts, getMenu } from "@/lib/db";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const menu = getMenu();
  const contacts = getContacts();

  return (
    <div className="flex min-h-screen flex-col">
      <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
      <SiteHeader menu={menu} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter menu={menu} contacts={contacts} />
      <SiteGuide />
    </div>
  );
}