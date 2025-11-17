import React from 'react'
import { ArrowRight } from 'lucide-react';
const RightCardContent = (props) => {
  return (
    <div><div className='absolute top-0 left-0 h-full w-full p-10 flex flex-col justify-between'>
            <h2 className='bg-white rounded-full h-12 w-12 f;flex justify-center p-4 py-2 items-center font-semibold text-black text-3xl'>{props.id+1}</h2>
            <div>
                <p className='pb-6'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dolore possimus ipsam ullam officiis omnis magni aliquid harum, laborum deserunt assumenda?</p>
                <div className='flex justify-between'>
                    <button className='bg-blue-600 rounded-full px-3 py-1 font-semibold '>{props.tag}</button>
                    <button className='bg-blue-600 rounded-full px-0.5 py-0.5'><ArrowRight size={35}/></button>
                </div>
            </div>
        </div></div>
  )
}

export default RightCardContent