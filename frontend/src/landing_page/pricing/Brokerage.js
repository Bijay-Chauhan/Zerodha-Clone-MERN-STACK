import React from "react";
import "../../styles/pricingBrokerage.css";

function Brokerage() {
  return (
    <div className="container brokerage-section">
      <div className="row p-5 mt-5 text-center brokerage-content">
        <h1 className="brokerage-heading">Charges explained</h1>
        <div className="col-6 p-4 brokerage-column">
          <h3>Securities/Commodities transaction tax</h3>
          <p>
            Tax by the government when transacting on the exchanges. Charged as
            above on both buy and sell sides when trading equity delivery.
            Charged only on selling side when trading intraday or on F&O.{" "}
          </p>{" "}
          <p>
            When trading at Zerodha, STT/CTT can be a lot more than the
            brokerage we charge. Important to keep a tab.
          </p>
          <h3>Transaction/Turnover Charges</h3>
          <p>
            Charged by exchanges (NSE, BSE, MCX) on the value of your
            transactions. BSE has revised transaction charges in XC, XD, XT, Z
            and ZP groups to ₹10,000 per crore w.e.f 01.01.2016. (XC and XD
            groups have been merged into a new group X w.e.f 01.12.2017) BSE has
            revised transaction charges in SS and ST groups to ₹1,00,000 per
            crore of gross turnover. BSE has revised transaction charges for
            group A, B and other non exclusive scrips (non-exclusive scrips from
            group E, F, FC, G, GC, W, T) at ₹375 per crore of turnover on flat
            rate basis w.e.f. December 1, 2022. BSE has revised transaction
            charges in M, MT, TS and MS groups to ₹275 per crore of gross
            turnover.
          </p>
          <h3>Call & trade</h3>
          <p>
            Additional charges of ₹50 per order for orders placed through a
            dealer at Zerodha including auto square off orders.
          </p>
          <h3>Stamp charges</h3>
          <p>
            Stamp charges by the Government of India as per the Indian Stamp Act
            of 1899 for transacting in instruments on the stock exchanges and
            depositories.
          </p>
        </div>

        <div className="col-6 p-4 brokerage-column">
          <h3>GST</h3>
          <p>
            Tax levied by the government on the services rendered. 18% of (
            brokerage + SEBI charges + transaction charges)
          </p>
          <h3>SEBI Charges</h3>
          <p>
            Charged at ₹10 per crore + GST by Securities and Exchange Board of
            India for regulating the markets.
          </p>
          <h3>DP (Depository participant) charges</h3>
          <p>
            ₹15.34 per scrip (₹3.5 CDSL fee + ₹9.5 Zerodha fee + ₹2.34 GST) is
            charged on the trading account ledger when stocks are sold,
            irrespective of quantity. Female demat account holders (as first
            holder) will enjoy a discount of ₹0.25 per transaction on the CDSL
            fee. Debit transactions of mutual funds & bonds get an additional
            discount of ₹0.25 on the CDSL fee.
          </p>
          <h3>AMC (Account maintenance charges)</h3>
          <p>
            Free for the first year on all new resident individual accounts. For
            BSDA demat account: Zero charges if the holding value is less than
            ₹4,00,000. To learn more about BSDA, Click here For non-BSDA demat
            accounts: ₹300/year + 18% GST charged quarterly (90 days). To learn
            more about AMC, Click here
          </p>
        </div>
      </div>
      <div className="disclaimer">
        <h2>Disclaimer</h2>
        <p>
          For Delivery based trades, a minimum of ₹0.01 will be charged per
          contract note. Clients who opt to receive physical contract notes will
          be charged ₹20 per contract note plus courier charges. Brokerage will
          not exceed the rates specified by SEBI and the exchanges. All
          statutory and regulatory charges will be levied at actuals. Brokerage
          is also charged on expired, exercised, and assigned options contracts.
          Free investments are available only for our retail individual clients.
          Companies, Partnerships, Trusts, and HUFs need to pay 0.1% or ₹20
          (whichever is less) as delivery brokerage. A brokerage of 0.25% of the
          contract value will be charged for contracts where physical delivery
          happens. For netted off positions in physically settled contracts, a
          brokerage of 0.1% will be charged.
        </p>
      </div>
    </div>
  );
}

export default Brokerage;
