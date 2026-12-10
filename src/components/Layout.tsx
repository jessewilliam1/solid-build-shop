import { useEffect, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppFloat from "./WhatsAppFloat";
import QuoteDrawer from "./QuoteDrawer";
import { trackPageView } from "@/lib/tracking";

const Layout = ({ children, hideFloat = false }: { children: ReactNode; hideFloat?: boolean }) => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    trackPageView();
  }, [pathname]);
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppFloat hideOnMobile={hideFloat} />
      <QuoteDrawer />
    </div>
  );
};

export default Layout;
