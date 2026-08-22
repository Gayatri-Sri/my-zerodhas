import React from "react";
function Hero() {
  return (
    <section className="container-fluid" id="supportHero">
      <div className="p-5" id="supportWrapper">
        <h4 className="fs-3">Support Portal</h4>
        <a href="" style={{textDecoration:"none"}}>Track Tickets</a>
      </div>

      <div className="row p-5 m-3 ">
        <div className="col-6 p-3">
          <h1>Search for an answer or browse help topics to create a ticket</h1>
          <input placeholder="Eg. How do I activate F&O" /><br/>
          <a href=""style={{textDecoration:"none"}}>Track account opening</a>&nbsp;&nbsp;
          <a href="" style={{textDecoration:"none"}}>Track segment activation</a>&nbsp;&nbsp;
          <a href="" style={{textDecoration:"none"}}>Intraday margins</a>&nbsp;&nbsp;
          <a href="" style={{textDecoration:"none"}}>Kite user manual</a>&nbsp;&nbsp;
        </div>
        <div className="col-6 p-3 ">
          <h1 className="fs-3">Featured</h1>
          <ol>
            <li><a href="" style={{textDecoration:"none"}}>Current Takeovers and Delisting - January 2024</a></li>
            <li>  <a href="" style={{textDecoration:"none"}}>latest Intraday Leverage</a></li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Hero;
