import React from 'react'
import './index.css'
const About = () => {
  return (
    <div className='about-section'>
      <img src='https://res.cloudinary.com/dqomsrhj6/image/upload/v1761455831/image_4_ozzo6w.png' className='left-img'/>
      <div className='text-container'>
        <p className='heading'>A B O U T  U S</p>
        <h1 className='text'>E X P E R I E N C E <br/>A U T H E N T I C<br/> S O U T H I N D I A N<br/> F L A V O R S  A T   T H E <br/>T I F F I N B O X</h1>
        <div>
            <button className='know-more-btn'>Know More</button>
        </div>
      </div>
    </div>
  )
}

export default About
