import type { ReactNode } from "react";
import { BackToTop } from "./BackToTop";
import { CartDrawer } from "./CartDrawer";
import { ChristmasAtmosphere } from "./ChristmasAtmosphere";
import { NewYearAtmosphere } from "./NewYearAtmosphere";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { StoreProvider } from "./store";

/**
 * Header, footer, back-to-top and cart shared by every page. Each page imports
 * its own base stylesheet followed by remodel/seasonal CSS so overrides win.
 */
export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <StoreProvider>
      <ChristmasAtmosphere />
      <NewYearAtmosphere />
      <SiteHeader />
      {children}
      <SiteFooter />
      <BackToTop />
      <CartDrawer />
    </StoreProvider>
  );
}
