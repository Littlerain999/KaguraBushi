import React from 'react'

function Login() {
  return (
    <>
        <div id="LOGIN-SECTION" className='
            border
            flex
            justify-center
            items-center
            py-[200px]
            bg-[rgb(245,245,245)]
        '>
            <div id="wrapper" className='
                bg-white
                shadow-xl
                text-gray-400
                text-[14px]
                px-19
                w-[500px]
                h-[400px]
                flex
                flex-col
                justify-center
                gap-4
                py-9
            '>
                <h1 className='text-center text-2xl font-bold text-black'>Login</h1>
                <p className='text-center'>Please login using account detail bellow.</p>
                <input type="text" placeholder='Email Address' className='block border border-gray-200 px-5 py-2 w-full' />
                <input type="text" placeholder='Password' className='block border border-gray-200 px-5 py-2 w-full' />
                <p>Forgot your password?</p>
                <button className='bg-pink-500 text-white font-bold w-full py-2'>Sign In</button>
                <p className='text-sm text-center'>Don’t have an Account?Create account</p>
            </div>
        </div>
    </>
  )
}

export default Login