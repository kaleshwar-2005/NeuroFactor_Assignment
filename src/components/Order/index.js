
import './index.css'
const Order = () => {
    return (
        <div className='bg-container'>
            <div className='head-section'>
                <div>
                    <p className='heading'>O N L I N E O R D E R</p>
                    <h1 className='text'>F R E S H   S O U T H <br /> I N D I A N F L A V O R S <br />D E L I V E R E D!</h1>
                </div>
                <img src='https://res.cloudinary.com/dqomsrhj6/image/upload/v1761481103/image_13_iawqbe.png' className='img'/>
            </div>
            <p className='paragraph'>Craving your favorite South Indian dishes? Enjoy the rich, authentic flavors of The Tiffin Box from the comfort of your home. Order online for a quick and easy delivery straight to your doorstep. Our dishes are prepared fresh and delivered fast, ensuring a delicious experience every time</p>
            <button className='order-btn'>Order Online</button>
        </div>
    )
}

export default Order
