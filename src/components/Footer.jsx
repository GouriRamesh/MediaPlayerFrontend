import { faFacebook, faInstagram, faLinkedin, faTwitter } from '@fortawesome/free-brands-svg-icons'
import { faVideo } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { Link } from 'react-router-dom'
function Footer() {
  return (
    <>
       <div className='row w-100 p-5'>
        <div className="col-md-4 p-3">
         <h5 className='text-warning'>
                   <FontAwesomeIcon icon={faVideo} className='me-3 ' />
                   Media Player
               </h5>
               <p className='mt-3'style={{textAlign:'justify'}}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita unde iste, tempora blanditiis modi rerum quis voluptate quam dicta adipisci accusantium ipsa voluptates, laborum voluptatum at a tempore asperiores neque.</p>
        </div>
        <div className="col-md-2 p-3 ">
         <h5 className='mb-4'>Links</h5>
         <Link to={'/'}><p>Landing Page</p></Link>
         <Link to={'/home'}><p>Home</p></Link>
         <Link to={'/watchhistory'}><p>Watch History</p></Link>
        </div>
        <div className="col-md-2 p-3">
         <h5 className='mb-4'>Guides</h5>
         <p>React</p>
         <p>React Bootstrap</p>
         <p>Bootwatch</p>
        </div>
        <div className="col-md-4 p-3">
         <h5 className='mb-4'>Contact Us</h5>
         
          <div className='d-flex'>
             <input type="text" placeholder='Email Id' className='form-control'  />
             <button type='button' className='btn btn-warning ms-1'>Subscribe</button>
          </div>
           <div className='mt-2 d-flex justify-content-between'>
              <FontAwesomeIcon icon={faInstagram} className='fa-2x' />
              <FontAwesomeIcon icon={faFacebook} className='fa-2x' />
              <FontAwesomeIcon icon={faTwitter} className='fa-2x' />
              <FontAwesomeIcon icon={faLinkedin}  className='fa-2x'/>
     
           </div>
         
        </div>
       </div>
    </>
  )
}

export default Footer