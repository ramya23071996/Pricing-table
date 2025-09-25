import React from "react";
import "./PricingTable.css"; // Import the CSS file

function PricingTable() {
  return (
    <div className="pricing-table">
      <div className="pricing-card">
        <h2>Basic</h2>
        <p className="price">₹299/mo</p>
        <ul>
          <li>1 User</li>
          <li>5GB Storage</li>
        </ul>
        <button>Choose Plan</button>
      </div>
      <div className="pricing-card">
        <h2>Standard</h2>
        <p className="price">₹599/mo</p>
        <ul>
          <li>3 Users</li>
          <li>15GB Storage</li>
        </ul>
        <button>Choose Plan</button>
      </div>
      <div className="pricing-card">
        <h2>Premium</h2>
        <p className="price">₹1499/mo</p>
        <ul>
          <li>Unlimited Users</li>
          <li>100GB Storage</li>
        </ul>
        <button>Choose Plan</button>
      </div>
    </div>
  );
}

export default PricingTable;
