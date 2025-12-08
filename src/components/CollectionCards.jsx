import React from 'react'

const CollectionCards = ({link,price,name,onClick }) => {
  return (
    <div className="col-lg-3 col-6" onClick={onClick}>
           <div className="row">
            <div className="col-12">  
                <img src={link} alt="img" className='img-fluid' />
            </div>
            <div className="col-12">
                <p className='card-name mt-3 fw-bold m-0'>{name}</p>
                <p className='fw-bold text-black'>{price}</p>  
            </div>
           </div>
       </div>
  )
}

export default CollectionCards