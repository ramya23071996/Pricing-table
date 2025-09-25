import React from "react";
import PricingTable from "./components/PricingTable";

function App() {
  return (
    <div>
      <h1 style={{textAlign: "center", margin: "2rem 0", fontFamily: "sans-serif"}}>Choose Your Plan</h1>
      <PricingTable />
    </div>
  );
}

export default App;
