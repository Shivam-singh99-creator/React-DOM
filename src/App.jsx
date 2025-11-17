import React from 'react'
import  Section1  from './Components/Section1/section1'
import  Section2  from './Components/Section2/Section2'
import Navbar from './Components/Section1/Navbar'
import PageContent1 from './Components/Section1/PageContent1'
const App= ()=> {
 const users = [
  {
    img : 'https://images.unsplash.com/photo-1541560052-5e137f229371?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D',
    tag : 'Game Designer',
    intro : ''
  },
  {
    img : 'https://media.istockphoto.com/id/2207541639/photo/young-professional-working-on-laptop-in-modern-office-setting.webp?a=1&b=1&s=612x612&w=0&k=20&c=EC_7jC-JsoyqQhouSSdc_oAqvwu_ncUkzaGt8TtFPBE=',
    tag : 'Banker',
    intro : ''
  },
  {
    img : 'https://images.unsplash.com/photo-1600275669283-4bf2bb8a990c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzB8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D',
    tag : 'Director',
    intro : ''
  },
 ]
  return (
    <div>
      <Section1 users={users}/>
    </div>
  )
}

export default App