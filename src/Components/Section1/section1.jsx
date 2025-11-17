import React from 'react'
import Navbar from '../Section1/Navbar'
import PageContent1 from '../Section1/PageContent1'

const section1 = (props) => {
  return (
    <div className=' h-screen w-full'>
      <Navbar/>
      <PageContent1 users={props.users}/>
    </div>
  )
}

export default section1