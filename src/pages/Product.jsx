import { useState } from 'react';
import { useApi } from '../components/GetApi'
import { useParams } from 'react-router-dom'
const Product = () => {
  const { data } = useApi();
  const { id } = useParams();
  const product = data.find((item) => item._id === id);
    const [selectedSize, setSelectedSize] = useState("M");
  const size = ["S", "M", "L", "X", "XXL"];
  return (
    <>
      <div className="container my-5 ">
        <div className="row">
          {/* product image section */}
          <div className="col-lg-6 ">
            <div className="row flex-column-reverse flex-md-row">
              <div className="col-3 col-md-2">
                <div className="col-12 my-3 mt-md-0">
                  <img src={`http://localhost:3000/upload/${product.image[0]}`} alt="product Img" className='img-fluid' />
                </div>
              </div>
              <div className="col-md-8 p-0 ">
                <img src={`http://localhost:3000/upload/${product.image[0]}`} alt="Product image" className='img-fluid w-100' />
              </div>
            </div>
          </div>
          {/* product content section */}
          <div className="col-lg-6 ">
            <div className="row">
              {/* Product Name */}
              <div className="col-12">
                <h1 className='h3 text-dark'>{product.productName}</h1>
              </div>
              {/* review */}
              <div className="col-12 d-flex mt-2">
                <div className='fs-6 text-warning py-1'>
                  <i class="fa-solid fa-star"></i>
                  <i class="fa-solid fa-star"></i>
                  <i class="fa-solid fa-star"></i>
                  <i class="fa-solid fa-star"></i>
                  <i class="fa-solid fa-star"></i>
                </div>
                <span className='ps-2 fs-5'>(122)</span>

              </div>

              {/* price */}
              <div className="col-12 mt-4">
                <h1 className='h2 text-dark'>{`$${product.Price}`}</h1>
              </div>
              <div className="col-12 mt-2">
                <p className='pe-5'>{product.description}</p>
              </div>

              {/* Size */}
              <div className="col-12 mt-3">
                <p className='text-dark'>Select Size</p>
                <div className="d-flex gap-2 flex-wrap">
                  {size.map((e) => (
                    <button
                      key={e}
                      type="button"
                      className={`btn size-btn ${selectedSize === e ? "active" : "" }`}
                      onClick={() => setSelectedSize(e)}
                    >
                      {e}
                    </button>
                  ))}
                </div>

              </div>

              <div className="col-12 mt-5 mb-4 ">
                 <button className='btn btn-dark px-4 rounded-0 py-2'>ADD TO CART</button>
              </div>
            
              <div className="col-12 p-0">
                <p className='m-2'> 100% Original product.</p>
                <p className='m-2'>Cash on delivery is available on this product.</p>
                <p className='m-2'>Easy return and exchange policy within 7 days</p>
               </div>
              <div className="col-12"></div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Product