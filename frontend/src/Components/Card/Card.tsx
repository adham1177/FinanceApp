import React from 'react'
import './Card.css';

type Props = {}

const Card = (props: Props) => {
  return (
    <div className='card'>
        <img src="image.jpg" alt="Card image" />
        <div className='details'>
            <h3>AAPL</h3>
            <p>110$</p>
        </div>

        <p className="info">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. At, saepe?
        </p>
    </div>
  )
}

export default Card