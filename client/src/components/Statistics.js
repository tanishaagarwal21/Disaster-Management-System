import React from 'react'
import '../assets/CSS/Statistics.css';

const Statistics = () => {
  return (
    <section className="statis">
      <div className="box incidents">
        <div className="lead">5,154</div>
        <h3>Incidents Registered</h3>
      </div>
      
      <div className="box communities">
        <div className="lead">245</div>
        <h3>Communities</h3>
      </div>
      
      <div className="box donations">
        <div className="lead">BDT 5,154</div>
        <h3>Total Donations</h3>
      </div>
      
      <div className="box people">
        <div className="lead">5,154</div>
        <h3>Affected People</h3>
      </div>
      
      <div className="box people">
        <div className="lead">5,154</div>
        <h3>Saved People</h3>
      </div>
      
      <div className="box volunteers">
        <div className="lead">5,154</div>
        <h3>Volunteers</h3>
      </div>
    </section>
  )
}


export {Statistics};
