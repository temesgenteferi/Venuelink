import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteMenu } from "@/components/site/SiteMenu";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SiteMenu />
      <main>{children}</main>
      <SiteFooter />
    </>
  );
}
