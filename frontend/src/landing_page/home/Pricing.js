import React from 'react'

const Pricing = () => {
  return (
    <div className='container'>
      <div className='row'>
        <div className='col-4'>
          <h1 className='mb-3 fs-2'>Unbeatable pricing</h1>
          <p>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
            <a href="" style={{textDecoration:"none"}}>see pricing <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>

          </div>
        <div className='col-2'></div>
        <div className='col-4'>
          <div className='row text-center'>
            <div className='col border p-3 '>
              <h1 className='mb-3'>0 <i class="fa fa-inr" aria-hidden="true"></i></h1>
              <p>Free equaty delivery and <br/> direct mutual funds</p>
            </div>
            <div className='col border p-3'>
               <h1 className='mb-3'>20<i class="fa fa-inr" aria-hidden="true"></i></h1>
              <p> intraday and F&O</p> 
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Pricing
