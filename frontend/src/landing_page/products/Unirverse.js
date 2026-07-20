import React from 'react'

function Universe() {
    return (
        <div className='container text-center mt-5 mb-5 p-5'>
            <div className='row text-center'>

                <h2>The Zerodha Universe</h2>
                <p>Extend your trading and investment experience even further with our partner platforms</p>

                <div className="col-4 mt-5 p-3">
                    <img style={{borderRadius:"100%", width:"53%"}} src="media/zerodhaFundhouse.png" />
                    <p className='text-small text-muted'>Options trading platform that lets you</p>
                </div>
                <div className="col-4 mt-5 p-3">
                    <img style={{borderRadius:"100%", width:"53%"}}  src="media/streakLogo.png" />
                    <p className='text-small text-muted'>Options trading platform that lets you </p>
                </div>
                <div className="col-4 mt-5 p-3">
                    <img style={{borderRadius:"100%", width:"53%"}} src="media/sensibullLogo.svg" />
                    <p className='text-small text-muted'>Options trading platform that lets you </p>
                </div>
                <div className="col-4 mt-5 p-3">
                    <img style={{borderRadius:"100%", width:"53%"}} src="media/smallcaseLogo.png" />
                    <p className='text-small text-muted'>Options trading platform that lets you </p>
                </div>
                <div className="col-4 mt-5 p-5">
                    <img style={{borderRadius:"100%", width:"53%"}} src="media/goldenpiLogo.png" />
                    <p className='text-small text-muted'>Options trading platform that lets you </p>
                </div>
                <div className="col-4 mt-5 p-3">
                    <img style={{borderRadius:"100%", width:"53%"}} src="media/dittoLogo.png" />
                    <p className='text-small text-muted'>Options trading platform that lets you .</p>
                </div>
        <button className='p-3 btn btn-primary fs-5' style={{width:"20%", margin:"0 auto"}}>Sign up for free</button>

            </div>
        </div>
    );
}
export default Universe