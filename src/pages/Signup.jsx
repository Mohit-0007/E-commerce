import React from 'react'
import { useForm } from 'react-hook-form'
import Subscribe from '../components/Subscribe'

const Signup = () => {
  
    const {register,handleSubmit,formState:{errors}}=useForm()
    const submit=(data)=>{
          console.log(data);
    }

  return (
    <>
    <div className="container min-vh-100 mt-5">
        <div className="row justify-content-center">
            <div className="col-12">
              <h1 className='text-center fs-1 fw-bold'>Sign Up___</h1>
            </div>
              <div className="col-8 col-lg-6 mt-5">
                <form onSubmit={handleSubmit(submit)} className='p-0 gy-5'noValidate>
                    <input type="text" className='form-control mb-3 border-1 border-dark rounded-0 remove-shadow' {...register('username',{required:'Username is required'})}  placeholder='Username'/>
                    {errors.username && (<p className='text-danger mb-2'>{errors.username.message}</p>)}       
                    <input type="email" className='form-control mt-3 border-1 border-dark rounded-0 remove-shadow' {...register('email',{required:'Email is required',pattern:{  value: /^\S+@\S+$/i,message:"Invalid Email"}})}  placeholder='Enter your email'/>
                    {errors.email && (<p className='text-danger mb-2'>{errors.email.message}</p>)}  
                    <input type="password" className='form-control mt-3 border-1 border-dark rounded-0 remove-shadow' {...register('password',{required:'Password is required'})} placeholder='Password' />
                    {errors.password&& (<p className='text-danger mb-2'>{errors.password.message}</p>)}
                    <button type='submit' className='btn btn-dark mt-3 rounded-0'>Submit</button> 
                </form>
              </div>
        </div>
    </div>
    
    {/* Subscribe */}

    <Subscribe/>
    </>
  )
}

export default Signup