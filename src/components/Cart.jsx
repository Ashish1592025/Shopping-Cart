import React, { useState } from 'react'

const Cart = ({cart,setCart}) => {

    // to show total price
    const [price, setPrice] = useState(0);

    // if something in cart map it, taking item.id as key due to it is unique 
    
  return (
    <div>
        {
            cart?.map((item) => (
                <div className="cart_box" key={item.id}>
                    <div className="cart_img">
                        <img src={item.img} alt={item.title}/>
                        <p>{item.title}</p>
                    </div>
                    <div>
                        <button>+</button>
                        <button>-</button>
                    </div>
                    <div>
                        <span>{item.price}</span>
                        <button>Remove</button>
                    </div>
                </div>
            ))
        }
    </div>
  )
}

export default Cart
