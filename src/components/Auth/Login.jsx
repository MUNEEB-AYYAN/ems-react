import React from 'react'

const Login = () => {
  return (
    <div className='flex h-screen w-screen items-center justify-center'>
      <div className='border-2 border-emerald-600 rounded-xl'>
        <form className='flex flex-col items-center justify-center p-20 '>
          <input required className='outline-none bg-transparent border-2 border-emerald-600 py-4 px-5 text-xl rounded-full placeholder:text-gray-400'
            type="email" placeholder='Enter Your Email' />
          <input required className='outline-none bg-transparent mt-3 border-2 border-emerald-600 py-4 px-5 text-xl rounded-full placeholder:text-gray-400'
          type="password" placeholder='Enter the password' />
          <button className='text-black outline-none mt-5 border-none bg-emerald-600 py-4 px-5 text-xl rounded-full placeholder:text-white'
          >Log in</button>
        </form>

      </div>

    </div>
  )
}

export default Login