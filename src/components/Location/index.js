import React from 'react'
import './index.css'

const Location = () => {
  return (
    <div className='location-container'>
      <div>
        <p className='location-heading'>OUR LOCATIONS</p>
        <h1 className='location-caption'>FIND US AT THESE LOCATIONS</h1>
        <button className='order-now-btn'>Order Now</button>
      </div>
      <img src='https://res.cloudinary.com/dqomsrhj6/image/upload/v1761496585/Group_38_iohtl8.png' className='location-img'/>
    </div>
  )
}

export default Location
