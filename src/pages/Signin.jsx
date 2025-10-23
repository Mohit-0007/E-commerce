import React from 'react'
import { useForm } from 'react-hook-form';
import Subscribe from '../components/Subscribe';
import { Link } from 'react-router-dom';

const Signin = () => {
     const {register,handleSubmit,formState:{errors}}=useForm()
        const submit=(data)=>{
              console.log(data);
        }
  return (
    <>
      <div className="container min-vh-100 mt-5">
        <div className="row justify-content-center">
            <div className="col-12">
              <h1 className='text-center fs-1 fw-bold'>Login___</h1>
            </div>
              <div className=" col-8 col-lg-6 mt-3">
                <div className="row">
                  <div className="col-12">
                    <form onSubmit={handleSubmit(submit)} className='p-0 gy-5' noValidate>
                    <input type="email" className='form-control mt-3 border-1 border-dark rounded-0 remove-shadow' {...register('email',{required:'Email is required',pattern:{  value: /^\S+@\S+$/i,message:"Invalid Email"}})}  placeholder='Email'/>
                    {errors.email && (<p className='text-danger mb-2'>{errors.email.message}</p>)}  

                    <input type="password" className='form-control mt-3 border-1 border-dark rounded-0 remove-shadow' {...register('password',{required:'Password is required'})} placeholder='Password' />
                    {errors.password&& (<p className='text-danger mb-2'>{errors.password.message}</p>)}
                </form>
                  </div>
                  {/* reset and create div */}
                  <div className="col-12 d-flex justify-content-between mt-2">
                    <Link to='/create-password' className='text-decoration-none text-dark'>Forget your password?</Link>
                    <Link to='/signup' className='text-decoration-none text-dark'>Create account</Link>
                  </div>
                  {/* button */}
                  <div className="col-12 d-flex justify-content-center mt-4 p-0">
                     <button type='submit' className='py-2 px-5 bg-dark border border-none text-white'>Submit</button>
                  </div>     
              </div>
              </div>
        </div>
    </div>

    {/* Subscribe */}

    <Subscribe/>
    
    </>
  )
}

export default Signin