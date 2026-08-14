import React from "react";
import "./Header.css";

export default function Header({ products, setProducts, setProductsToDispay }) {
  const handleSearch = (e) => {
    const filtered = products.filter((item) =>
      item.title.toLowerCase().includes(e.target.value.toLowerCase())
    );
    console.log(filtered);
    setProductsToDispay(filtered);
  };

  return (
    <header className="header-cont">
      <p className="logo">The Peoples Store</p>
      <input
        type="text"
        placeholder="Search for items..."
        onChange={handleSearch}
      />
      <div className="button-cont">
        <p className="login">Login</p>
      </div>
    </header>
  );
}
