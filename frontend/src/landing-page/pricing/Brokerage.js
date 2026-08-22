import React, { useState } from "react";

/**
 * Brokerage.js (fixed & combined)
 * - Bootstrap-based layout
 * - Underline-style tabs
 * - All tables (brokerage + account opening + AMC + optional services + explanations)
 * - Make sure Bootstrap CSS is loaded in your project
 */

export default function Brokerage() {
  const [active, setActive] = useState("equity");

  return (
    <div className="container my-5">
      {/* local styles: tab underline + small table tweaks */}
      <style>{`
        .pricing-tabs { border-bottom: 1px solid #e6e6e6; display:flex; gap:22px; padding: 0 8px; align-items:flex-end; }
        .pricing-tabs button {
          background: transparent;
          border: 0;
          padding: 12px 6px;
          font-size: 16px;
          color: #4a90e2;
          cursor: pointer;
          position: relative;
          outline: none;
        }
        .pricing-tabs button.inactive { color: #666; }
        .pricing-tabs button.active::after {
          content: '';
          position: absolute;
          left: 6px;
          right: 6px;
          bottom: -1px;
          height: 2px;
          background: #2c7cff;
        }
        .brokerage-table { margin-top: 18px; }
        .brokerage-table .table { font-size: 13px; }
        .cta-link { margin-top: 14px; text-align:center; }
      `}</style>

      {/* Header */}
      <div className="row p-5 mt-2 border-bottom text-center">
        <div className="col-12">
          <h1>Brokerage</h1>
          <h3 className="text-muted mt-3 fs-5">Charges & fees for different segments</h3>
        </div>
      </div>

      {/* Tabs (underline style) */}
      <div className="row mt-4">
        <div className="col-12">
          <div className="pricing-tabs">
            <button
              className={active === "equity" ? "active" : "inactive"}
              onClick={() => setActive("equity")}
            >
              Equity
            </button>

            <button
              className={active === "currency" ? "active" : "inactive"}
              onClick={() => setActive("currency")}
            >
              Currency
            </button>

            <button
              className={active === "commodity" ? "active" : "inactive"}
              onClick={() => setActive("commodity")}
            >
              Commodity
            </button>
          </div>
        </div>
      </div>

      {/* Content: brokerage tables + CTA */}
      <div className="row brokerages mt-3">
        <div className="col-12 brokerage-table">
          {/* EQUITY */}
          {active === "equity" && (
            <div>
              <div className="table-responsive p-3">
                <table className="table table-bordered align-middle">
                  <thead className="table-light">
                    <tr>
                      <th></th>
                      <th>Equity Delivery</th>
                      <th>Equity Intraday</th>
                      <th>F&O - Futures</th>
                      <th>F&O - Options</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Brokerage</td>
                      <td>Zero Brokerage</td>
                      <td>0.03% or ₹20/executed order (whichever is lower)</td>
                      <td>0.03% or ₹20/executed order</td>
                      <td>₹20 per executed order</td>
                    </tr>
                    <tr>
                      <td>STT/CTT</td>
                      <td>0.1% on buy & sell</td>
                      <td>0.025% on the sell side</td>
                      <td>0.02% on the sell side</td>
                      <td>
                        <ul style={{ margin: 0, paddingLeft: 18 }}>
                          <li>0.125% of intrinsic value on options bought & exercised</li>
                          <li>0.1% on sell side (on premium)</li>
                        </ul>
                      </td>
                    </tr>
                    <tr>
                      <td>Transaction charges</td>
                      <td>NSE: 0.00297% · BSE: 0.00375%</td>
                      <td>NSE: 0.00297% · BSE: 0.00375%</td>
                      <td>NSE: 0.00173% · BSE: 0</td>
                      <td>NSE: 0.03503% (on premium) · BSE: 0.0325% (on premium)</td>
                    </tr>
                    <tr>
                      <td>GST</td>
                      <td colSpan="4">18% on (brokerage + SEBI charges + transaction charges)</td>
                    </tr>
                    <tr>
                      <td>SEBI charges</td>
                      <td>₹10 / crore</td>
                      <td>₹10 / crore</td>
                      <td>₹10 / crore</td>
                      <td>₹10 / crore</td>
                    </tr>
                    <tr>
                      <td>Stamp charges</td>
                      <td>0.015% or ₹1500 / crore on buy side</td>
                      <td>0.003% or ₹300 / crore on buy side</td>
                      <td>0.002% or ₹200 / crore on buy side</td>
                      <td>0.003% or ₹300 / crore on buy side</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="cta-link">
                <a href="#calculator" className="text-primary">
                  Calculate your costs upfront using our brokerage calculator
                </a>
              </div>
            </div>
          )}

          {/* CURRENCY */}
          {active === "currency" && (
            <div>
              <div className="table-responsive p-3">
                <table className="table table-bordered align-middle">
                  <thead className="table-light">
                    <tr>
                      <th></th>
                      <th>Currency futures</th>
                      <th>Currency options</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Brokerage</td>
                      <td>0.03% or ₹20/executed order whichever is lower</td>
                      <td>₹20/executed order</td>
                    </tr>
                    <tr>
                      <td>STT/CTT</td>
                      <td>No STT</td>
                      <td>No STT</td>
                    </tr>
                    <tr>
                      <td>Transaction charges</td>
                      <td>NSE: 0.00035% · BSE: 0.00045%</td>
                      <td>NSE: 0.0311% · BSE: 0.001%</td>
                    </tr>
                    <tr>
                      <td>GST</td>
                      <td colSpan="2">18% on (brokerage + SEBI charges + transaction charges)</td>
                    </tr>
                    <tr>
                      <td>SEBI charges</td>
                      <td colSpan="2">₹10 / crore</td>
                    </tr>
                    <tr>
                      <td>Stamp charges</td>
                      <td>0.0001% or ₹10 / crore on buy side</td>
                      <td>0.0001% or ₹10 / crore on buy side</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="cta-link">
                <a href="#calculator" className="text-primary">
                  Calculate your costs upfront using our brokerage calculator
                </a>
              </div>
            </div>
          )}

          {/* COMMODITY */}
          {active === "commodity" && (
            <div>
              <div className="table-responsive p-3">
                <table className="table table-bordered align-middle">
                  <thead className="table-light">
                    <tr>
                      <th></th>
                      <th>Commodity futures</th>
                      <th>Commodity options</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Brokerage</td>
                      <td>0.03% or ₹20/executed order whichever is lower</td>
                      <td>₹20/executed order</td>
                    </tr>
                    <tr>
                      <td>STT/CTT</td>
                      <td>0.01% on sell side (Non-Agri)</td>
                      <td>0.05% on sell side</td>
                    </tr>
                    <tr>
                      <td>Transaction charges</td>
                      <td>MCX: 0.0021% · NSE: 0.0001%</td>
                      <td>MCX: 0.0418% · NSE: 0.001%</td>
                    </tr>
                    <tr>
                      <td>GST</td>
                      <td colSpan="2">18% on (brokerage + SEBI charges + transaction charges)</td>
                    </tr>
                    <tr>
                      <td>SEBI charges</td>
                      <td>
                        Agri: ₹1 / crore<br />
                        Non-agri: ₹10 / crore
                      </td>
                      <td>₹10 / crore</td>
                    </tr>
                    <tr>
                      <td>Stamp charges</td>
                      <td>0.002% or ₹200 / crore on buy side</td>
                      <td>0.003% or ₹300 / crore on buy side</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="cta-link">
                <a href="#calculator" className="text-primary">
                  Calculate your costs upfront using our brokerage calculator
                </a>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* --- Next sections: Account opening, AMC, Optional services, Charges explained etc. --- */}
      <div className="row mt-5">
        <div className="col-12">
          <h2>Charges for account opening</h2>
          <p className="text-muted">Types of account and one-time charges</p>
        </div>
      </div>

      {/* Account opening table */}
      <div className="row mb-5">
        <div className="col-12">
          <div className="table-responsive">
            <table className="table table-bordered">
              <thead className="table-light">
                <tr>
                  <th>Type of account</th>
                  <th>Charges</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Online account</td>
                  <td><span className="badge bg-success">FREE</span></td>
                </tr>
                <tr>
                  <td>Offline account</td>
                  <td><span className="badge bg-success">FREE</span></td>
                </tr>
                <tr>
                  <td>NRI account (offline only)</td>
                  <td>₹ 500</td>
                </tr>
                <tr>
                  <td>Partnership, LLP, HUF or Corporate accounts (offline only)</td>
                  <td>₹ 500</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Demat AMC */}
      <div className="row mb-5">
        <div className="col-12">
          <h3>Demat AMC (Annual Maintenance Charge)</h3>
          <div className="table-responsive mt-3">
            <table className="table table-bordered">
              <thead className="table-light">
                <tr>
                  <th>Value of holdings</th>
                  <th>AMC</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Up to ₹4 lakh</td>
                  <td><span className="badge bg-success">FREE*</span></td>
                </tr>
                <tr>
                  <td>₹4 lakh - ₹10 lakh</td>
                  <td>₹ 100 per year, charged quarterly*</td>
                </tr>
                <tr>
                  <td>Above ₹10 lakh</td>
                  <td>₹ 300 per year, charged quarterly</td>
                </tr>
              </tbody>
            </table>
            <small className="text-muted">
              *Lower AMC is applicable only if the account qualifies as a Basic Services Demat Account (BSDA).
            </small>
          </div>
        </div>
      </div>

      {/* Optional services */}
      <div className="row mb-5">
        <div className="col-12">
          <h3>Charges for optional value added services</h3>
          <div className="table-responsive mt-3">
            <table className="table table-bordered">
              <thead className="table-light">
                <tr>
                  <th>Service</th>
                  <th>Billing Frequency</th>
                  <th>Charges</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Tickertape</td>
                  <td>Monthly / Annual</td>
                  <td>Free: 0 | Pro: 249/2399</td>
                </tr>
                <tr>
                  <td>Smallcase</td>
                  <td>Per transaction</td>
                  <td>Buy & Invest More: 100 | SIP: 10</td>
                </tr>
                <tr>
                  <td>Kite Connect</td>
                  <td>Monthly</td>
                  <td>Connect: 500 | Personal: Free</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Charges explained */}
      <div className="row mb-5">
        <div className="col-12">
          <h3>Charges explained</h3>
          <p className="text-muted">Short descriptions of major charges, taxes, and other terms.</p>
        </div>

        <div className="col-12">
          <div className="row">
            {/* left column */}
            <div className="col-md-6">
              <h5>Securities/Commodities transaction tax</h5>
              <p className="small text-muted">
                Tax levied by the government on trades done on the exchanges. Charged on buy & sell for some segments; on sell only for others (e.g. equity delivery).
              </p>

              <h5>Transaction/Turnover Charges</h5>
              <p className="small text-muted">
                Charged by exchanges (NSE, BSE, MCX) on the value of your transactions. Rates vary by exchange and product.
              </p>

              <h5>Call & trade</h5>
              <p className="small text-muted">
                Additional charges of ₹50 per order for orders placed through a dealer including auto square off orders.
              </p>

              <h5>Stamp charges</h5>
              <p className="small text-muted">
                Stamp duties imposed by the Government of India as per Indian Stamp Act for transactions.
              </p>

              <h5>NRI brokerage charges</h5>
              <p className="small text-muted">
                For non-PIAS accounts and PIAS accounts different flat fees apply; GST & AMC may be charged separately. (Refer to exchange for exact rates.)
              </p>

              <h5>Account with debit balance</h5>
              <p className="small text-muted">
                If the account is in debit balance, any order placed may be charged additional fees or interest depending on policy.
              </p>

              <h5>Charges for Investor's Protection Fund Trust (IPFT) by NSE</h5>
              <p className="small text-muted">
                Small per crore charges on different product categories as mandated by the exchanges.
              </p>
            </div>

            {/* right column */}
            <div className="col-md-6">
              <h5>GST</h5>
              <p className="small text-muted">
                Tax levied by the government on services rendered. Typically 18% applied on brokerage + SEBI charges + transaction charges.
              </p>

              <h5>SEBI Charges</h5>
              <p className="small text-muted">
                Charged at a fixed small rate (example: ₹10 per crore) by the Securities and Exchange Board of India to regulate markets.
              </p>

              <h5>DP (Depository Participant) charges</h5>
              <p className="small text-muted">
                Charges applied by the depository participant for debits/credits to the demat account (example values shown in screenshots).
              </p>

              <h5>Pledging charges</h5>
              <p className="small text-muted">₹30 + GST per pledge request per ISIN (example).</p>

              <h5>AMC (Account maintenance charges)</h5>
              <p className="small text-muted">
                Maintenance charges for demat accounts (BSDA may get zero charges depending on balance).
              </p>

              <h5>Corporate action order charges</h5>
              <p className="small text-muted">Charges like ₹20 plus GST for buybacks / delisting / OFS orders placed through the console (example).</p>

              <h5>Payment gateway charges</h5>
              <p className="small text-muted">Small fees (e.g. ₹9 + GST) for payments via UPI or gateways; may not apply to all transfer types.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Margin Trading Facility (MTF) & other small sections */}
      <div className="row mb-5">
        <div className="col-12 col-md-6 mb-4">
          <h4>Margin Trading Facility (MTF)</h4>
          <ul className="small text-muted">
            <li>MTF Interest: example 0.04% per day (₹40 per lakh) on the funded amount — applied from T+1 till sale.</li>
            <li>MTF Brokerage: 0.3% or ₹20/executed order (whichever is lower) — example value.</li>
            <li>MTF pledge charge: ₹15 + GST per pledge/unpledge request per ISIN.</li>
          </ul>
        </div>

        <div className="col-12 col-md-6 mb-4">
          <h4>Trading using 3-in-1 account with block functionality</h4>
          <ul className="small text-muted">
            <li>Delivery & MTF Brokerage: 0.5% per executed order (example).</li>
            <li>Intraday Brokerage: 0.05% per executed order (example).</li>
          </ul>
        </div>
      </div>

      {/* Other charges & notes */}
      <div className="row mb-5">
        <div className="col-12">
          <h4>Other charges & notes</h4>
          <ul className="small text-muted">
            <li>Physical CMR request: first request free. Later requests may incur courier + GST charges.</li>
            <li>Off-market transfer charges: example ₹25 per transaction.</li>
            <li>Delayed Payment Charges: Interest levied at example 18% p.a. or 0.05% per day on debit balance.</li>
            <li>Payment gateway fees: small fixed fee for UPI or gateway transfers in some cases.</li>
          </ul>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="row mb-4">
        <div className="col-12">
          <h5>Disclaimer</h5>
          <p className="small text-muted">
            For delivery-based trades a minimum charge may apply per contract note. Clients who opt to receive physical contract notes may be charged courier fees. Brokerage will not exceed rates specified by SEBI and the exchanges. All statutory and regulatory charges will be levied at actuals. Brokerages for expired, exercised, and assigned option contracts and other special cases are charged as per the exchange and internal policy. The values and examples shown above are representative — replace with exact rates from your policy docs if required.
          </p>
        </div>
      </div>
    </div>
  );
}
