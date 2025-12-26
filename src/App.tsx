import RaghadToast from "@/components/RaghadToast"
import SimpleToaster from "@/components/SimpleToaster";
import RaghdaTooltip from "@/components/RaghadTooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "@/context/CartContext";
import Men from "./pages/Men";
import MenPlusSize from "./pages/MenPlusSize";
//import Women from "./pages/Women";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <RaghdaTooltip text="">
      <CartProvider>
        <RaghadToast message="" show={false} onClose={() => {}} />
        <SimpleToaster message="" show={false} duration={3000} onClose={() => {}} />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Men />} />
            <Route path="/men-plus-size" element={<MenPlusSize />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="/men" element={<Men />} />
            <Route path="/men-plus-size" element={<MenPlusSize />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </RaghdaTooltip>
  </QueryClientProvider>
);

export default App;
