import type { ReactNode } from "react";
import { BackToTop } from "./BackToTop";
import { CartDrawer } from "./CartDrawer";
import { ChristmasAtmosphere } from "./ChristmasAtmosphere";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { StoreProvider } from "./store";

/**
 * Header, footer, back-to-top and cart shared by every page. Each page imports
 * its own base stylesheet followed by remodel.css and christmas.css so overrides win.
 */
export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <StoreProvider>
      <ChristmasAtmosphere />
      <SiteHeader />
      {children}
      <SiteFooter />
      <BackToTop />
      <CartDrawer />
    </StoreProvider>
  );
}
