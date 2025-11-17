import React from 'react'
import RightCard from '../Section1/RightCard'

const rightContent = (props) => {
  return (
    <div className='h-full w-2/3 flex rounded-3xl overflow-x-auto flex-nowrap gap-2 p-6'>
      {
        props.users.map(function(elem,idx){
          return <RightCard key={idx} id={idx} img={elem.img} tag={elem.tag}/>
        })
      }
    </div>
  )
}

export default rightContent