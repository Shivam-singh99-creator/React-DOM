import React from 'react'
import LeftContent from '../Section1/LeftContent'
import RightContent from '../Section1/RightContent'

const pageContent1 = (props) => {
  return (
    <div className='py-6 flex justify-between items-center h-[90vh] px-26'>
        <LeftContent/>
        <RightContent users={props.users}/>
    </div>
  )
}

export default pageContent1