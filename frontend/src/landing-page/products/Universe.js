import React from "react";
function Universe() {
  return (
    <div className="container mt-5">
      <div className="row text-center">
        <h1>The Zerodha Universe</h1>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        <div className="col-4 p-3 mt-5">
          <img src="media/images/smallcaseLogo.png"  style={{ height: "40px", width: "auto", objectFit: "contain" }} />
          <p className="text-small text-muted">Thematic investment platform</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img
            src="media/images/streakLogo.png"
            style={{ height: "40px", width: "auto", objectFit: "contain" }}
          />
          <p className="text-small text-muted">Alog & Strategy platform</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img
            src="media/images/sensibullLogo.svg"
            style={{ height: "40px", width: "auto", objectFit: "contain" }}
          />
          <p className="text-small text-muted">Options traning platform</p>
        </div>

        <div className="col-4 p-3 mt-5">
          <img
            src="media/images/zerodhaFundhouse.png"
            style={{ height: "40px", width: "auto", objectFit: "contain" }}
          />
          <p className="text-small text-muted">Asser managment</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img
            src="media/images/goldenpiLogo.png"
            style={{ height: "40px", width: "auto", objectFit: "contain" }}
          />
          <p className="text-small text-muted">Bond trading platform</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img
            src="media/images/dittoLogo.png"
            style={{ height: "40px", width: "auto", objectFit: "contain" }}
          />
          <p className="text-small text-muted">Insurance platform</p>
        </div>
      </div>
    </div>
  );
}

export default Universe;
