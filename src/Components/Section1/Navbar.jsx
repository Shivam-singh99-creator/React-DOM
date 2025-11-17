import React from 'react'

const Navbar = () => {
  return (
    <div className='flex items-center justify-between py-6 px-6'>
        <h4 className='bg-black rounded-full py-3 px-5 mx-3 tracking-wide  text-white'>Target Audience</h4>
        <button className='bg-gray-200 px-6 py-2 uppercase rounded-full text-black font-semibold mx-3 tracking-wider'>Digital Banking Platform</button>
    </div>
  )
}

export default Navbar