import React from "react";
import { useEffect, useState } from "react";
import "./covid.css";

function Covid() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const getData = async () => {
      try {
        const ref = await fetch(
          "https://api.rootnet.in/covid19-in/stats/latest",
        );
        const real = await ref.json();
        setData(real.data.regional[0]);
      } catch (err) {
        console.log(err);
      }
    };
    getData();
  }, []);

  return (
    <>
      <h4>LIVE </h4>
      <h1>COVID-19 UPDATES</h1>
      <h3>India</h3>
      <section>
        <div className="feature-grid">
          <div className="feature-card">
            <p>
              <span>our </span>Andaman and Nicobar Islands Reports
            </p>
          </div>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <p>
              <span>our </span>confirmedCasesIndian<br></br>
              {data.confirmedCasesIndian}
            </p>
          </div>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <p>
              <span>our </span>Discharged<br></br>
              {data.discharged}
            </p>
          </div>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <p>
              <span>Total </span>Deaths<br></br>
              {data.deaths}
            </p>
          </div>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <p>
              <span>Total </span>Confirmed<br></br>
              {data.totalConfirmed}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Covid;
