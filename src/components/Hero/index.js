import React from 'react'
import { PiInstagramLogoThin,PiFacebookLogoThin,PiTwitterLogoThin} from "react-icons/pi";
import './index.css'
const Hero = () => {
    return (
        <div className='banner-section'>
            <div className='header'>
                <img src='https://res.cloudinary.com/dqomsrhj6/image/upload/v1761451236/Group_8_b9ol2p.png' alt='hamburger-icon' className='hamburger-icon' />
                <button className='view-now-btn'>View Menu</button>
            </div>
            <div className='middle-container'>
                <div className='first-container'>
                    <img src='https://res.cloudinary.com/dqomsrhj6/image/upload/v1761454036/Group_7_x3iodz.png' alt='logo' className='logo' />
                    <h1 className='first-container-heading'>A U T H E N T I C <br/>S O U T H I N D I A N <br/>C U I S I N E</h1>
                    <button className='order-now-btn'>Order Now</button>
                </div>
                <div className='second-container'>
                    <img src='https://res.cloudinary.com/dqomsrhj6/image/upload/v1761454889/2147894625_1_zzvbwc.png' className='pan-img'/>
                </div>
                <div className='icons-container'>
                    <div className='icon-container'>
                        <PiInstagramLogoThin/>
                    </div>
                    <div className='icon-container'>
                        <PiFacebookLogoThin/>
                    </div>
                    <div className='icon-container'>
                        <PiTwitterLogoThin/>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Hero
