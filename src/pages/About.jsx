import React, { useState } from 'react'
import Subscribe from '../components/Subscribe'

const About = () => {
  const [sub,setSubcribe] = useState('')
  return (
    <>
   {/* about us hero section  */}
    <div className="container">
        <div className="row">
            <div className="col-12 mt-5">
                  <p className='text-center fs-2'><span className='header-color'>ABOUT</span>US___</p>
            </div>
            <div className="col-12 mt-5">
                <div className="row">
                  {/* img div */}
                    <div className="col-lg-6">
                     <img src="about_img.png" alt="About Image" className='img-fluid'/>
                    </div>
                    {/* content div */}
                    <div className="col-lg-6 my-auto ps-3">

                        <p className='fs-6'>Forever was born out of a passion for innovation and a desire to revolutionize the way people shop online. Our journey began with a simple idea: to provide a platform where customers can easily discover, explore, and purchase a wide range of products from the comfort of their homes.</p>

                        <p className='fs-6'>Since our inception, we've worked tirelessly to curate a diverse selection of high-quality products that cater to every taste and preference. From fashion and beauty to electronics and home essentials, we offer an extensive collection sourced from trusted brands and suppliers.</p>

                        <p className='fw-bold fs-6'>Our Mission</p>

                        <p className='fs-6'>Our mission at Forever is to empower customers with choice, convenience, and confidence. We're dedicated to providing a seamless shopping experience that exceeds expectations, from browsing and ordering to delivery and beyond.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/* Chooses us */}
     <div className="container min-vh-100 d-flex align-items-center">
      <div className="row">
        <div className="col-12 p-0">
          <p className='fw-bold text-dark'><span className='header-color'>WHY</span>CHOOSE US___</p>
        </div>
        {/* sections */}
        <div className="col-12">
          <div className="row">
            <div className="col-lg-4 p-3 p-lg-5 border-1 border ">
              <p className='fw-bold'>QUALITY ASSURANCE:</p>
              <p className='ls-1'>We meticulously select and vet each product to ensure it meets our stringent quality standards.</p>
            </div>
            <div className="col-lg-4 p-3 p-lg-5 border-1 border ">
              <p className='fw-bold'>CONVENIENCE:</p>
              <p className='ls-1'>With our user-friendly interface and hassle-free ordering process, shopping has never been easier.</p>
            </div>
            <div className="col-lg-4 p-3 p-lg-5 border-1 border ">
              <p className='fw-bold'>EXCEPTIONAL CUSTOMER SERVICE:</p>
              <p className='ls-1'>Our team of dedicated professionals is here to assist you the way, ensuring your satisfaction is our top priority.</p>
            </div>
          </div>
        </div>
      </div>
     </div>
     {/* Subscribe section */}
     <Subscribe/>  

     </>
  )
}

export default About