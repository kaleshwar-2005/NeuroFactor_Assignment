import React from 'react'
import './index.css'

const Chef = () => {
  return (
    <section className="chef-section">
      <p className="chef-heading">CHEF</p>
      <h1 className="chef-title">OUR BRAND CHEF</h1>

      <div className="chef-content">
        <img
          src="https://res.cloudinary.com/dqomsrhj6/image/upload/v1761491582/447811980_18437712034009784_105850652782027639_nd_1_p7qwha.png"
          className="chef-img"
          alt="Chef Jomon"
        />
        <div className="chef-text-container">
          <h2 className="chef-name">CHEF JOMON</h2>
          <p className="chef-role">Senior Chef at The Tiffin Box</p>
          <p className="chef-description">
            Craving your favorite South Indian dishes? Enjoy the rich, authentic flavors of The Tiffin Box from the comfort of your home. Order online for a quick and easy delivery straight to your doorstep. Our dishes are prepared fresh and delivered fast, ensuring
            Craving your favorite South Indian dishes? Enjoy the rich, authentic flavors of The Tiffin Box from the comfort of your home.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Chef
