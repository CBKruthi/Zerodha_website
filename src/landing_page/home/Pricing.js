import React from 'react'
import {Link} from "react-router-dom";

function Pricing(){
    return(
    <div className='container pt-5 mb-5 mt-5'>
        <div className='row mb-5'>
            <div className='col-4'>
                <h1>Unbeatable pricing</h1>
                <p>We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.</p>
            <Link to='/pricing' className='text-decoration-none'>See pricing <i class="fa-solid fa-arrow-right"></i> </Link>
            </div>
            <div className='col-2'></div>
            <div className='col-6'>
                <div className='row text-center'>
                    <div className='col p-4 border'>
                        <h1>₹0</h1>
                        <p className='text-muted mt-4'>Free equity delivery and direct mutual funds</p>
                    </div>
                    <div className='col p-4 border'>
                        <h1>₹0</h1>
                        <p className='text-muted mt-4'>Intraday and F&O</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
    )
}

export default Pricing;