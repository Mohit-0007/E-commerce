import React from 'react'
import { Link } from 'react-router-dom'
import Subscribe from '../components/Subscribe'
const Contact = () => {
  return (
    <>
      <div className="container my-5">
        <div className="row">
          <div className="col-12">
            <p className='header-color fs-2 fw-bold text-center'>CONTACT<span className='text-dark ps-1'>US___</span></p>
          </div>
          <div className="col-lg-12 mt-5 mb-5">
            <div className="row justify-content-center">
              <div className="col-lg-5">
                <img src="contact_img.png" alt="Clothes Image" className='img-fluid' />
              </div>
              <div className="col-lg-5 my-auto text-center text-lg-start ms-lg-2  ">
                  <p className='fw-bold fs-4  mb-4  mt-5 mt-lg-0'>OUR STORE</p>

                  <p className='mb-3'>54709 Willms Station <br />
                    Suite 350, Washington, USA</p>

                   <p className='mb-3'>Tel: (415) 555‑0132</p> 

                   <p className='mb-4'>Email: greatstackdev@gmail.com</p> 

                   <p className='fw-bold fs-4'>CAREERS AT FOREVER</p>

                   <p className='fs-6 mb-4'>Learn more about our teams and job openings.</p>

                   <Link className="btn btn-outline-dark">Explore Jobs</Link>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Subscribe */}
      <Subscribe/>   

    </>
  )
}

export default Contact