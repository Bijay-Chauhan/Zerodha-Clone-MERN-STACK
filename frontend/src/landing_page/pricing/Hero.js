import React from "react";
import "../../styles/pricingHero.css";
function Hero() {
  return (
    <div className="container pricing-hero">
      <div className="row p-5 mt-5 border-bottom text-center pricing-heading">
        <h1>Charges</h1>
        <h3>List of all charges and taxes</h3>
      </div>
      <div className="row p-5 mt-5 text-center pricing-cards">
        <div className="col-4 p-4 pricing-card">
          <img src="media/images/pricingEquity.svg" />
          <h1>Free equity delivery</h1>
          <p>
            All equity delivery investments (NSE, BSE), are absolutely free — ₹
            0 brokerage.
          </p>
        </div>
        <div className="col-4 p-4 pricing-card">
          <img src="media/images/intradayTrades.svg" />
          <h1>Intraday and F&O trades</h1>
          <p>
            Flat ₹ 20 or 0.03% (whichever is lower) per executed order on
            intraday trades across equity, currency, and commodity trades. Flat
            ₹20 on all option trades.
          </p>
        </div>
        <div className="col-4 p-4 pricing-card">
          <img src="media/images/pricingEquity.svg" />
          <h1>Free direct MF</h1>
          <p>
            All direct mutual fund investments are absolutely free — ₹ 0
            commissions & DP charges.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
