import React from 'react'

function Hero(){
    return ( 

        <div className='row p-5 mt-5 mb-5 ' style={{backgroundColor:"#397DD0" , height:"60vh"}}>
            <div className='col-1' style={{color: "white"}}></div>
            <div className='col-4 p-2 mb-5 text-start' style={{color: "white"}}>
                <h4 className='p-2 mb-5'>Support Portal</h4>
                <h3 className='fs-4'>Search for an answer or browse help topics to creat a ticket</h3>
            <button className=' mt-2' style={{color:"black" , height:"50px",width:"90%", borderRadius:"7%"}}> Eg: how do i active F&Q , why is my order gentting rejected</button>
                <br/>
                <div className='p-3 mt-2 mr-5'>
                <a href=""style={{color: "white"}}>Track account opning     </a>
                <a href=""style={{color: "white"}}>Track segment activation  </a>
                <a href=""style={{color: "white"}}>intraday</a>
                <a href=""style={{color: "white"}}>margins  </a>
                <a href=""style={{color: "white"}}>Kite user manual</a>
                </div>
            </div>
            <div className='col-1' style={{color: "white"}}></div>
            <div className='col-4 p-3 mb-3 '>
                <div className="text-end">
                <a href="" style={{color:"white"}}> Track Ticket</a></div>
                <h3 className='p-3 mb-2 mt-5' style={{color:"white"}}>Feature</h3>
                <a style={{color: "white"}} href=" ">1. Current Takeovers and Delisting - January 2024</a><br/><br/>
                <a style={{color: "white"}} href=""> 2. Latest Interaday leverages - MIS & C0</a>

            </div>

        </div>
        
);
}
export default Hero