import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductList from "./pages/ProductList";
import ProductDetail from "./components/ProducutDetail";
import Navbar from "./components/Navbar";
import Cart from "./components/Cart";
import FormItem from "./pages/FormItem";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path = "/form/list" element={<FormItem/>}/>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
