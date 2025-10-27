import React from 'react'
import './index.css'
const Footer = () => {
  return (
    <div className='footer-container'>
      <img src='https://res.cloudinary.com/dqomsrhj6/image/upload/v1761454036/Group_7_x3iodz.png' className='footer-img'/>
      <h1 className='footer-heading'>SUBSCRIBE TO OUR NEWSLETTER</h1>
      <div className='form-container'>
        <input className='input-form' placeholder='EMAIL ADDRESS'/>
        <button className='subscribe-btn'>Subscribe </button>
      </div>
      <div className='contact-us-sectiion'>
            <h3>CONTACT US</h3>
            <p>01234567890</p>
            <p>INFO@TIFFINBOX.CO.UK</p>
            <p>ALLERTON RD.LIVERPOOL L25 7RE</p>
      </div>
      <div className='buttons-container'>
        <button>MENU</button>
        <button>ORDER ONLINE</button>
        <button>BOOK A TABLE</button>
        <button>ABOUT US</button>
        <button>CONTACT US</button>
      </div>
    </div>
  )
}

export default Footer
