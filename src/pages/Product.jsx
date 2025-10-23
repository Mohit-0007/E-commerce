import React from 'react'

const Product = () => {
  return (
    <>
    <div className="container my-5">
        <div className="row">
            {/* product image section */}
            <div className="col-lg-8">
              <div className="row">
                          <div className="col-2">
                               <div className="col-12">
                                <img src="/Cards-img/Rectangle 3608.png" alt="product Img" className='img-fluid'/>
                               </div>
               
                          </div>
                          <div className="col-lg-10 p-0">
                            <img src="/Cards-img/Rectangle 3608.png" alt="Product image" className='img-fluid' />
                          </div>
                     </div>
            </div>
            {/* product content section */}
            <div className="col-lg-4">

            </div>
        </div>
    </div>
    </>
  )
}

export default Product