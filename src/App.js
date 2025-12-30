import React, { useState, useMemo, useCallback } from "react";
import ProductList from "./ProductList";

function App() {
  const [count, setCount] = useState(0);

  const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Phone", price: 20000 },
    { id: 3, name: "Headphones", price: 3000 },
    { id: 4, name: "Keyboard", price: 1500 },
  ];

  // ✅ useMemo: total price calculation optimized
  const totalPrice = useMemo(() => {
    console.log("Total price calculated");
    return products.reduce((sum, item) => sum + item.price, 0);
  }, [products]);

  // ✅ useCallback: function reference stable
  const handleSelectProduct = useCallback((product) => {
    console.log("Selected product:", product.name);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>React Performance Optimization</h2>

      <h3>Total Price: ₹{totalPrice}</h3>

      <button onClick={() => setCount(count + 1)}>
        Counter: {count}
      </button>

      <hr />

      <ProductList
        products={products}
        onSelect={handleSelectProduct}
      />
    </div>
  );
}

export default App;
