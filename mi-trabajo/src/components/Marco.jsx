import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Cabecera from "./Cabecera";
import Footer from "./Footer";

// Cabecera y pie comunes a todas las páginas interiores.
export default function Marco() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <Cabecera />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
