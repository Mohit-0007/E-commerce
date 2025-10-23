import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col-12 mb-4 p-0">
            <Link to="/" className="navbar-brand d-flex align-items-center ">
              <img src="logo (2).png" alt="logo" className="img-fluid d-block mx-auto mx-lg-0" />
            </Link>
          </div>
          <div className="col-lg-12">
            <div className="row">
              <div className="col-lg-8 col-12 pe-lg-5 p-0">
                <p className='pt-lg-3 pe-lg-5 pe-0 me-lg-5 me-0 text-center text-lg-start'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
              </div>
              <div className="col-12 col-md-2 text-center text-lg-start my-5 my-lg-0 mx-auto">
                <h6 className="fw-bold text-dark mb-lg-5 mb-3">COMPANY</h6>
                 <Link to="/" className="d-block mb-2 text-decoration-none text-dark">Home</Link>
                 <Link to="/about" className="d-block mb-2 text-decoration-none text-dark">About Us</Link>
                 <Link to="/delivery" className="d-block mb-2 text-decoration-none text-dark">Delivery</Link>
                 <Link to="/privacy" className="d-block mb-0 text-decoration-none text-dark">Privacy Policy</Link>
              </div>
              <div className="col-12 col-lg-2 text-center text-lg-start  my-3 my-lg-0">
                <h6 className='fw-bold text-dark  mb-lg-5 mb-3  mx-auto mx-md-0'>GET IN TOUCH</h6>
                <p>+1-212-456-7890</p>
                <p>greatstackdev@gmail.com</p>
              </div>
            </div>
          </div>
          <div className="col-12 border-1 border-top mt-4 p-0">
                <p className="text-center header-color pt-3">Copyright 2024 © GreatStack.dev - All Right Reserved.</p>
          </div>
        </div>

      </div>
    </>
  )
}

export default Footer