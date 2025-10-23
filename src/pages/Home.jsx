
import { Link } from "react-router-dom";
import Card from "../components/Card";
import Subscribe from "../components/Subscribe";
const Home = () => {
  return (
    <>

      {/* Hero section */}

      <div className="container mt-2">
        <div className="row">
          <div className="col-lg-6 d-flex justify-contant-center align-items-center my-5 my-lg-0">
            <div className="row mx-auto ">
              <div className="col-lg-12">
                <p className="header-color">___ OUR BESTSELLERS</p>
                <h1 className="header-color fs-1 py-1">LATEST ARRIVALS</h1>
                <Link to='/' className="text-decoration-none header-color fw-bold">SHOP NOW ____</Link>
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-sm-12 p-0">
            <img src="header_img.png" alt="Header image" className="img-fluid " />
          </div>
        </div>
      </div>

      {/* Latest Collections*/}

      <div className="container my-5 my-lg-0 ">
        <div className="row">
          <div className="col-12 text-center mt-5">
            <h1 className="text-black"><span className="header-color">LATEST</span> COLLECTIONS___</h1>
            <p className="">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the.</p>
          </div>
          <div className="col-12 mt-5 ">
            <div className="row">
              <div className="col-12">
                <div className="row d-flex justify-content-center ">
                  <Card name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3608.png" price="$149" />
                  <Card name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3609.png" price="$149" />
                  <Card name="Men Pure Cotton T-shirt" link="/Cards-img/Rectangle 3611.png" price="$149" />
                  <Card name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3613.png" price="$149" />
                  <Card name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3615.png" price="$149" />
                  <Card name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3616.png" price="$149" />
                  <Card name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3617.png" price="$149" />
                  <Card name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3619.png" price="$149" />
                  <Card name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3634.png" price="$149" />
                  <Card name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3635.png" price="$149" />
                  <Card name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3635.png" price="$149" />
                  <Card name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3635.png" price="$149" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* best seller */}

      <div className="container my-5">
        <div className="row">
          <div className="col-12 text-center mt-5">
            <h1 className="text-black"><span className="header-color">BEST</span> SELLER___</h1>
            <p className="">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the.</p>
          </div>
          <div className="col-12 mt-5 ">
            <div className="row">
              <div className="col-12">
                <div className="row d-flex justify-content-center ">
                  <Card name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3608.png" price="$149" />
                  <Card name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3609.png" price="$149" />
                  <Card name="Men Pure Cotton T-shirt" link="/Cards-img/Rectangle 3611.png" price="$149" />
                  <Card name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3613.png" price="$149" />
                  <Card name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3615.png" price="$149" />
                  <Card name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3616.png" price="$149" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Exchange return customer */}

      <div className="container my-5 py-5">
        <div className="row">
          <div className="col-lg-4 d-flex align-items-center flex-column my-5">
            <i class="fas fa-sync-alt mb-3 fs-3"></i>
            <p className="fw-bold m-0">Easy Exchange Policy</p>
            <p className="header-color">We offer hassle free  exchange policy</p>
          </div>
          <div className="col-lg-4 d-flex align-items-center flex-column my-5">
            <i class="fa-solid fa-check mb-3 fs-3"></i>
            <p className="fw-bold m-0">7 Days Return Policy</p>
            <p className="header-color">We provide 7 days free return policy </p>
          </div>
          <div className="col-lg-4 d-flex align-items-center flex-column my-5">
            <i class="fas fa-headset mb-3 fs-3"></i>
            <p className="fw-bold m-0">Best Customer Support</p>
            <p className="header-color">We provide 24/7 customer support</p>
          </div>
        </div>
      </div>

      {/* Subscribe now  section*/}

      <Subscribe/>

    </>
  )
}

export default Home