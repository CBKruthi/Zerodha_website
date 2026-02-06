import React from 'react'

function Team(){
    return(
        <div className='container border-top'>
            <div className="row p-3 mt-3">
        <h1 className="text-center fs-2">
          People
        </h1>
        </div>
        <div className='row mt-3'>
        <div className="col-6 p-3 text-center">
            <img src="./media/images/nithinKamath.jpg" alt="" style={{borderRadius:"50%", width:"45%"}} />
            <p className='pt-3 mt-3'>Nithin Kamath</p>
            <p>Founder, CEO</p>
        </div>
        <div className="col-6 p-5">
            <p>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>
          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p>Playing basketball is his zen.</p>
          <p>
            Connect on <a href="">Homepage</a> / <a href="">TradingQnA</a> /{" "}
            <a href="">Twitter</a>
          </p>
        </div>
      </div>
        </div>
       
    )
}

export default Team;