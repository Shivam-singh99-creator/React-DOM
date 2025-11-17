import React from 'react'
import { ArrowUpRight } from 'lucide-react';

const leftContent = () => {
  return (
    <div className='flex flex-col h-full text-black px-10 w-1/3'>
        <div className='p-6'>
            <h3 className='text-6xl font-bold  mb-7'>Prospective <br /> <span className='text-gray-300'>Customer</span><br /> Segmentation</h3>
            <p className='text-xl text-gray-500 font-medium'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nihil dolore reprehenderit ratione aperiam obcaecati eos earum soluta doloremque facere dolor?</p>
        </div>
            <div className='text-9xl'> 
                <ArrowUpRight size={109}  />
            </div>
    </div>
  )
}

export default leftContent