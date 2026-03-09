import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import React, { Suspense } from "react";

const Layout = React.lazy(() => import("../src/layout/Layout"));
const Home = React.lazy(() => import("../src/pages/Home"));
const About = React.lazy(() => import("../src/pages/About"));
const Contact = React.lazy(() => import("../src/pages/Contact"));
const Cart = React.lazy(() => import("../src/pages/Cart"));
const ProductDetails = React.lazy(() => import("../src/pages/ProductDetails"));
const Products = React.lazy(() => import("../src/pages/Products"));

function App() {
  return (
    <Suspense fallback="Loading...">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="products" element={<Products />} />
            <Route path="productdetails" element={<ProductDetails />} />
            <Route path="cart" element={<Cart />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </Suspense>
  );
}

export default App;