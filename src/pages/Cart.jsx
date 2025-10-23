import React from 'react'
import { useState } from 'react'

const Cart = () => {
  const [hidecart,setCart] = useState(true);
    return (
<>
            
<div class="container p-0 min-vh-100">
  <div class="row">
    <div class="col-12 mt-5">
      <p class="header-color fs-2">YOUR <span class="text-dark">CART ___</span></p>
    </div>

    <div class="col-12 border-bottom border-top py-3">
      <div class="row align-items-center g-3">
       
        <div class="col-2 col-lg-1">
          <img src="/Cards-img/Rectangle 3608.png" alt="img" class="img-fluid"/>
        </div>
     
        <div class="col-9 col-sm-10 col-md-9">
          <div class="row align-items-center">
            <div class="col-12">
              <p class="fw-bold mb-1">Boy Round Neck Pure Cotton T-shirt</p>
            </div>

            <div class="col-12 mt-1 ">
              <div class="row align-items-center text-center text-md-start g-2">
                <div class="col-lg-1 col-3 col-md-2">
                  <p class="mb-0 fw-semibold text-start">$60</p>
                </div>

                <div class="col-lg-1 col-2">
                  <div class="bg-light border border-1 py-2 ">
                    <p class="mb-0 fw-semibold text-center">M</p>
                  </div>
                </div>

                <div class="col-lg-4 col-4 col-lg-2 ms-md-auto ms-0 ">
                  <input type="number" name="cartnumber" min="1"
                         class="form-control text-center shadow-none border"/>
                </div>

                <div class="col-1 col-md-1 mt-2 mt-md-0 text-center ms-sm-4 ms-lg-auto ">
                  <i class="fa-solid fa-trash fs-5"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

        </>
    )
}

export default Cart