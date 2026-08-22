import React, { useState, useContext } from "react";
import axios from "axios";

import GeneralContext from "./GeneralContext";

import "./BuyActionWindow.css";

const BuyActionWindow = ({ uid }) => {
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(0.0);

  // ← FIX: read function from context
  const { closeBuyWindow } = useContext(GeneralContext);

  const handleBuyClick = async (e) => {
    // prevent any default if used inside a form
    if (e && e.preventDefault) e.preventDefault();

    try {
      await axios.post("http://localhost:3002/newOrder", {
        name: uid,
        qty: Number(stockQuantity),
        price: Number(stockPrice),
        mode: "BUY",
      });

      // close only after successful request
      closeBuyWindow();
    } catch (err) {
      console.error("Buy request failed:", err);
      // optionally show user feedback
    }
  };

  const handleCancelClick = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    closeBuyWindow();
  };

  return (
    <div className="container" id="buy-window" draggable="true">
      <div className="regular-order">
        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              name="qty"
              id="qty"
              onChange={(e) => setStockQuantity(e.target.value)}
              value={stockQuantity}
            />
          </fieldset>
          <fieldset>
            <legend>Price</legend>
            <input
              type="number"
              name="price"
              id="price"
              step="0.05"
              onChange={(e) => setStockPrice(e.target.value)}
              value={stockPrice}
            />
          </fieldset>
        </div>
      </div>

      <div className="buttons">
        <span>Margin required ₹140.65</span>
        <div>
          <button className="btn btn-blue" onClick={handleBuyClick} type="button">
            Buy
          </button>
          <button className="btn btn-grey" onClick={handleCancelClick} type="button">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default BuyActionWindow;
