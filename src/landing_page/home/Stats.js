import React from 'react';
import {Link} from "react-router-dom";

function Stats(){
    return(
    <div className='container p-5 m-5'>
        <div className='row'>
            <div className='col-6'>
                <h1 className='pb-4'>Trust with confidence</h1>
                <h3>Customer-first always</h3>
                <p className='pb-2 text-muted'>That's why 1.3+ crore customers trust Zerodha with ₹3.5+ lakh crores
            worth of equity investments.</p>

                 <h3>No spam or gimmicks</h3>
                 <p className='pb-2 text-muted'>No gimmicks, spam, "gamification", or annoying push notifications.
            High quality apps that you use at your pace, the way you like.</p>

                <h3>The Zerodha universe</h3>
                <p className='pb-2 text-muted'>Not just an app, but a whole ecosystem. Our investments in 30+
            fintech startups offer you tailored services specific to your needs.</p>

                <h3>Do better with money</h3>
                <p className='pb-2 text-muted'>With initiatives like Nudge and Kill Switch, we don't just
            facilitate transactions, but actively help you do better with your
            money.</p>

            </div>
            <div className='col-6'>
                <img src="media/images/ecosystem.png" alt="" style={{width:'90%'}} />
                <div className="d-flex gap-4 mt-3 text-center mx-5">
                <Link
                    to="/products"
                    className="text-primary fw-semibold text-decoration-none mr-5"
                >
                    Explore our products <i class="fa-solid fa-arrow-right"></i>
                </Link>

                <Link
                    to="/kite"
                    className="text-primary fw-semibold text-decoration-none"
                >
                    Try Kite
                </Link>
                </div>

            </div>
        </div>
    </div>
    )
}

export default Stats;