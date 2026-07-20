import React from 'react'

function Awards(){
    return ( 
    <div className='container p-5 mt-5'>
        <div className='row '>
            <div className='col-6 p-5'>
                <img src='media/largestBroker.svg'/>
            </div>
            <div className='col-6 p-5'>
                <h1>Largest stock brocker in India</h1>
                <p className='mb-5'>2+ million Zerodha clints contribute to volumes in india daily by trading and investing in.</p>

                <div className ='row'>
                <div className ='col-6 p-4'>
                    <ul>
                    <li>
                        <p>Open demat account</p>
                    </li>
                    <li>
                        <p>Minor demat account</p>
                    </li>
                    <li>
                        <p>NRI demat account</p>
                    </li>
                    </ul>
                    </div>
                 <div className ='col-6 p-4'>
                    <ul>
                    <li>
                        <p>HUF demat account</p>
                    </li>
                    <li>
                        <p>Commodity</p>
                    </li>
                    <li>
                        <p>Dematerialisation</p>
                    </li>
                        
                    </ul>
                    </div>

                </div>
                <img src='media\pressLogos.png' style={{width:"90%"}}/>
                
            </div>
        </div>
    </div>
);
}
export default Awards;