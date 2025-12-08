import React, { useState } from 'react'


const Subscribe = () => {

    const [subValue, setSub] = useState('')
    // console.log(subValue)
    return (
        <div className="container mb-5 pb-5">
            <div className="row d-flex justify-content-center">
                <h1 className="text-black text-center fs-3">Subscribe now & get 20% off</h1>
                <p className="header-color text-center">Lorem Ipsum is simply dummy text of the printing and typesetting industry. </p>
                <div className="border border-1 col-lg-7 d-flex p-0 mt-3">
                    <input type="email" placeholder="Enter your email id" className="border-0  flex-grow-1 ps-3" onChange={(e) => setSub(e.target.value)}/>
                    <button type='submit' className=" text-white bg-black border-0 px-3 py-3">
                        SUBSCRIBE
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Subscribe