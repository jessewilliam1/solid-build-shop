import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QuoteProvider } from "@/lib/quote";
import Index from "./pages/Index";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Calculator from "./pages/Calculator";
import About from "./pages/About";
import FAQ from "./pages/FAQ";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const App = () => (
  <QuoteProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/produtos" element={<Products />} />
        <Route path="/produto/:id" element={<ProductDetail />} />
        <Route path="/calculadora" element={<Calculator />} />
        <Route path="/sobre" element={<About />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contato" element={<Contact />} />
        {/* endereços antigos */}
        <Route path="/guia-medidas" element={<Navigate to="/calculadora" replace />} />
        <Route path="/ofertas" element={<Navigate to="/produtos" replace />} />
        <Route path="/lancamentos" element={<Navigate to="/produtos" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </QuoteProvider>
);

export default App;
