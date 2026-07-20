import React from 'react'

function CreateTicket(){
    return ( 
    <div className='container'>

        <div className='row p-5 mt-5 mb-5'>
            <h1 className='fs-2'> To create a ticket, select a relavent topic</h1>
            <div className='col-4 p-5 mt-5 mb-5 '>
                <h4><i class="fa fa-plus-circle" aria-hidden="true"></i>Account Opning</h4><br/><br/>
                <a href="" style={{textDecoration:"none"}}>Online accound opning</a> <br/><br/>
                <a href=""style={{textDecoration:"none"}}>offline account opning</a><br/><br/>
                <a href=""style={{textDecoration:"none"}}>Company, Partnership and HUF Account OPning</a><br/><br/>
                <a href=""style={{textDecoration:"none"}}>NRI Account opning</a><br/><br/>
                <a href=""style={{textDecoration:"none"}}>Charges at Zerodht</a><br/><br/>
            </div>
            <div className='col-4  p-5 mt-5 mb-5'>
                <h4><i class="fa fa-plus-circle" aria-hidden="true"></i>Your Zerodha Account</h4><br/><br/>
                <a href=""style={{textDecoration:"none"}}>Lognin Credential</a><br/><br/>
                <a href=""style={{textDecoration:"none"}}>Account modification and segment addition</a><br/><br/>
                <a href=""style={{textDecoration:"none"}}>Dp ID and bank deatial </a><br/><br/>
                <a href=""style={{textDecoration:"none"}}>Your Profile</a><br/><br/>
                <a href=""style={{textDecoration:"none"}}>Transefer and conversion of shear</a><br/><br/>
            </div>
            <div className='col-4 p-5 mt-5 mb-5'>
                <h4><i class="fa fa-plus-circle" aria-hidden="true"></i>Your Zerodha Account</h4><br/><br/>
                <a href=""style={{textDecoration:"none"}}>margin lever product and order type</a><br/><br/>
                <a href=""style={{textDecoration:"none"}}>kite Web and Mobile</a><br/><br/>
                <a href=""style={{textDecoration:"none"}}>Trading FAQs</a><br/><br/>
                <a href=""style={{textDecoration:"none"}}>Corporate Action </a><br/><br/>
                <a href=""style={{textDecoration:"none"}}>Sentinel</a><br/><br/>
            </div>
        </div>
    </div> 
);
}
export default CreateTicket