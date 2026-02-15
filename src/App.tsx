import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { ProductDetailPage as Home } from "./components/pdp/ProductDetailPage";
import { CartProvider } from "./context/CartContext";
import { Layout } from "./components/Layout";
import { CheckoutPage } from "./components/checkout/CheckoutPage";
import { SuccessPage } from "./components/checkout/SuccessPage";

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <CartProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/success" element={<SuccessPage />} />
          </Route>
        </Routes>
      </CartProvider>
    </Suspense>
  );
}

export default App;
