import React from 'react'

function Awards(){
    return(
            <div className='container mt-5'>
                <div className='row'>
                    <div className='col-6'>
                       <img src="media/images/largestBroker.svg" alt="" />
                    </div>
                    <div className='col-6'>
                        <h1>Largest stock broker in India</h1>
                        <p>2+ million Zerodha clients contribute to over 15% of all retail
            order volumes in India daily by trading and investing in:</p>
                        <div className='row p-5 text-start mb-5'>
                            <div className='col'>
                                <ul>
                            <li>
                                <p>Future and Options</p>
                            </li>
                            <li>
                                <p>Commodity derivatives</p>
                            </li>
                            <li>
                                <p>Currency derivatives</p>
                            </li>
                            </ul>
                            </div>
                            <div className='col'>
                                <ul>
                            <li>
                                <p>Stocks & IPOs</p>
                            </li>
                            <li>
                                <p>Direct mutual funds</p>
                            </li>
                            <li>
                                <p>Bonds and Govt. Securities</p>
                            </li>
                            </ul>
                            </div>
                            <img className='mt-2' style={{width:'80%'}} src="/media/images/pressLogos.png" alt="" />
                        </div>
                        
                    </div>
                </div>
            </div>
    );

}

export default Awards;