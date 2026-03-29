import React from "react";

export default function Navbar() {
  return (
    <nav style={{backgroundColor:"#4f46e5", color:"white", padding:"10px 20px", display:"flex", justifyContent:"space-between"}}>
      <h1 style={{fontWeight:"bold"}}>AON APPS</h1>
      <div>
        <a href="/" style={{marginRight:"15px", color:"white"}}>Home</a>
        <a href="/cart" style={{marginRight:"15px", color:"white"}}>Cart</a>
        <a href="/orders" style={{color:"white"}}>History</a>
      </div>
    </nav>
  );
}