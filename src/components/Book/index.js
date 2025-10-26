import React from 'react'
import './index.css'

const Book = () => {
  return (
    <div className='book-container'>
      <img
        src='https://res.cloudinary.com/dqomsrhj6/image/upload/v1761482027/4454cz_1_fptfbf.png'
        className='book-img'
        alt='Book Table'
      />
      <div className='book-text-container'>
        <p className='book-heading'>B O O K T A B L E</p>
        <h1 className='book-text'>P L A N N I N G A <br/>M E A L A T T H E <br/>T I F F I N B O X</h1>
        <p className='book-paragraph'>
          Craving your favorite South Indian dishes? Enjoy the rich, authentic flavors of The Tiffin Box from the comfort of your home. Order online for a quick and easy delivery straight to your doorstep. Our dishes are prepared fresh and delivered fast, ensuring a delicious
        </p>
        <button className='book-btn'>Book Table</button>
      </div>
    </div>
  )
}

export default Book
