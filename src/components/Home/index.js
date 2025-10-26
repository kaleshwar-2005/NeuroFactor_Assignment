import React from 'react'
import Hero from '../Hero'
import About from '../About'
import Menu from '../Menu'
import Order from '../Order'
import Book from '../Book'
import Special from '../Specialities'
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
    </div>
  )
}

export default Home
