import React from 'react'
import { Link } from 'react-router-dom';


function NotFound() {
  return (
      <div className ='container p-5 '>
      <div className='row text-center mb-3'>
        <h1 className='mt-5 fs-3 mb-3'>404 Error</h1>
        <p >Sorry , the page you are looking for does not exist.</p>
        <Link className='p-3 btn btn-primary fs-5' style={{width:"15%", margin:"0 auto"}} to="/">O..o.. Go Home</Link>
        
      </div>

    </div>
  )
}

export default NotFound