import React, { useState } from 'react'
import CollectionCards from '../components/CollectionCards';


const Collection = () => {
    const [selected, setSelected] = useState('Price: Low To High');
    const [check, setCheck] = useState('');
    const [type, setType] = useState('');
    return (
        <div className="container my-5">
            <div className="row justify-content-center">
                {/* check box category */}
                <div className="col-lg-2">
                    <div className="row">
                        <div className="col-12 p-0">
                            <h2>FILTER</h2>
                        </div>
                        {/* check box one */}
                        <div className="col-12 border border-1">
                            <p className='mb-2'>CATEGORIES</p>
                            <div className="form-check">
                                <input className="form-check-input" type="radio" value="Men" id="defaultCheck1" name='category' onChange={(e) => setCheck(e.target.value)} />
                                <label className="form-check-label" htmlFor="defaultCheck1">
                                    Men
                                </label>

                            </div>
                            <div className="form-check">
                                <input class="form-check-input" type="radio" value="Women" id="defaultCheck1" name='category' onChange={(e) => setCheck(e.target.value)} />
                                <label class="form-check-label" htmlFor="defaultCheck1">
                                    Women
                                </label>

                            </div>
                            <div className="form-check"> <input class="form-check-input" type="radio" value="Kids" name='category' id="defaultCheck1" onChange={(e) => setCheck(e.target.value)} />
                                <label class="form-check-label" htmlFor="defaultCheck1">
                                    Kids
                                </label>
                            </div>
                        </div>
                        {/* check box second */}
                        <div className="col-12 mt-4">
                            <div className="row">
                                <div className="col-12 border border-1">
                                    <p className='mb-2'>TYPE</p>
                                    <div className="form-check">
                                        <input className="form-check-input" type="radio" value="Topwear" id="defaultCheck2" name='type' onChange={(e) => setType(e.target.value)} />
                                        <label className="form-check-label" htmlFor="defaultCheck1">
                                            Topwear
                                        </label>
                                    </div>
                                    <div className="form-check">
                                        <input class="form-check-input" type="radio" value="Bottomwear" id="defaultCheck2" name='type' onChange={(e) => setType(e.target.value)} />
                                        <label class="form-check-label" htmlFor="defaultCheck1">
                                            Bottomwear
                                        </label>

                                    </div>
                                    <div className="form-check"> <input class="form-check-input" type="radio" value="Winterwear" name='type' id="defaultCheck2" onChange={(e) => setType(e.target.value)} />
                                        <label class="form-check-label" htmlFor="defaultCheck1">
                                            Winterwear
                                        </label>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
                {/* collections clothes  */}
                <div className="col-lg-9 ms-lg-3 p-0">
                    <div className="row">
                        <div className="col-12">
                            <div className="row">
                                <div className="col-lg-8 mt-5 mt-lg-0 text-center text-lg-start mb-3 mb-lg-0"><h3 className='text-dark fs-3'><span className='header-color'>ALL</span> COLLECTIONS ___</h3></div>
                                <div className="col-lg-4 d-flex justify-content-center text-center text-lg-start">
                                    <div className="dropdown">
                                        <button
                                            className="btn btn-light dropdown-toggle"
                                            type="button"
                                            data-bs-toggle="dropdown"
                                            aria-expanded="false"
                                        >
                                            {selected}
                                        </button>
                                        <ul className="dropdown-menu">
                                            <li><button className="dropdown-item" onClick={() => setSelected('Price: Low To High')}>Price: Low To High</button></li>
                                            <li><button className="dropdown-item" onClick={() => setSelected('Price: High To Low')}>Price: High To Low</button></li>
                                            <li><button className="dropdown-item" onClick={() => setSelected('Newest First')}>Newest First</button></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* cards */}
                        <div className="col-lg-12  mt-4 mt-lg-1 ">
                            <div className="row d-flex justify-content-start ">
                                <CollectionCards name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3608.png" price="$149" />
                                <CollectionCards name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3609.png" price="$149" />
                                <CollectionCards name="Men Pure Cotton T-shirt" link="/Cards-img/Rectangle 3611.png" price="$149" />
                                <CollectionCards name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3613.png" price="$149" />
                                <CollectionCards name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3615.png" price="$149" />
                                <CollectionCards name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3616.png" price="$149" />
                                <CollectionCards name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3608.png" price="$149" />
                                <CollectionCards name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3609.png" price="$149" />
                                <CollectionCards name="Men Pure Cotton T-shirt" link="/Cards-img/Rectangle 3611.png" price="$149" />
                                <CollectionCards name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3613.png" price="$149" />
                                <CollectionCards name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3615.png" price="$149" />
                                <CollectionCards name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3616.png" price="$149" />
                                <CollectionCards name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3608.png" price="$149" />
                                <CollectionCards name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3609.png" price="$149" />
                                <CollectionCards name="Men Pure Cotton T-shirt" link="/Cards-img/Rectangle 3611.png" price="$149" />
                                <CollectionCards name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3613.png" price="$149" />
                                <CollectionCards name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3615.png" price="$149" />
                                <CollectionCards name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3616.png" price="$149" />
                                <CollectionCards name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3608.png" price="$149" />
                                <CollectionCards name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3609.png" price="$149" />
                                <CollectionCards name="Men Pure Cotton T-shirt" link="/Cards-img/Rectangle 3611.png" price="$149" />
                                <CollectionCards name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3613.png" price="$149" />
                                <CollectionCards name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3615.png" price="$149" />
                                <CollectionCards name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3616.png" price="$149" />
                                <CollectionCards name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3608.png" price="$149" />
                                <CollectionCards name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3609.png" price="$149" />
                                <CollectionCards name="Men Pure Cotton T-shirt" link="/Cards-img/Rectangle 3611.png" price="$149" />
                                <CollectionCards name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3613.png" price="$149" />
                                <CollectionCards name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3615.png" price="$149" />
                                <CollectionCards name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3616.png" price="$149" />
                                <CollectionCards name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3615.png" price="$149" />
                                <CollectionCards name="Women Round Neck Cotton Top" link="/Cards-img/Rectangle 3616.png" price="$149" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default Collection
