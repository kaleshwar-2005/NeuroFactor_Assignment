import React from 'react'
import Hero from '../Hero'
import About from '../About'
import Menu from '../Menu'
import Order from '../Order'
import Book from '../Book'
import Special from '../Specialities'
import Chef from '../Chef'
import Testimonials from '../Testimonials'
import Location from '../Location'
import Community from '../Community'
import Footer from '../Footer'
import './index.css'
const Home = () => {
  return (
    <div>
        <Hero/>
        <About/>
        <Menu/>
        <Order/>
        <Book/>
        <Special/>
        <Chef/>
        <Testimonials/>
        <Location/>
        <Community/>
        <Footer/>
    </div>
  )
}

export default Home
