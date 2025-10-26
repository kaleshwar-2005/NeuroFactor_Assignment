import React from 'react'
import './index.css'

const Menu = () => {
  return (
    <div className='menu-section'>
      <p className='heading'>F E A T U R E D   M E N U</p>
      <h1 className='text'>D I S C O V E R O U R M O S T <br/>P O P U L A R D I S H E S</h1>
      <div className='images-container'>
        <img src='https://res.cloudinary.com/dqomsrhj6/image/upload/v1761479954/Group_18_iu8g2j.png' className='image'/>
        <img src='https://res.cloudinary.com/dqomsrhj6/image/upload/v1761479954/Group_18_iu8g2j.png' className='image'/>
        <img src='https://res.cloudinary.com/dqomsrhj6/image/upload/v1761479954/Group_18_iu8g2j.png' className='image'/>
      </div>
      <button className='explore-btn'>Explore Full Menu</button>
    </div>
  )
}

export default Menu
