
import { Link } from "react-router-dom";
import Card from "../components/Card";
import Subscribe from "../components/Subscribe";
import { useNavigate } from 'react-router-dom';
import { useApi } from '../components/GetApi'
const Home = () => {

  const { data } = useApi()
  const navigate = useNavigate();
  const handelsubmit = (id) => {
    navigate(`/product/${id}`);
    console.log("product data");
  }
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
                  {
                    data.slice(0,12).map((e) => {
                       return <Card name={e.productName} link={`http://localhost:3000/upload/${e.image[0]}`} price={`$${e.Price}`} key={e._id} onClick={()=>handelsubmit(e._id)} />
                    })
                  }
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
                                   {
                    data.slice(0,6).map((e) => {
                       return <Card name={e.productName} link={`http://localhost:3000/upload/${e.image[0]}`} price={`$${e.Price}`} key={e._id} onClick={() =>handelsubmit(e._id)} />
                    })
                  }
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

      <Subscribe />

    </>
  )
}

export default Home