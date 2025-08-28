import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Shop from './components/Shop'
import './App.css'
import Cart from './components/Cart'

const App = () => {

  // cart me array of objects
  const[cart,setCart] = useState([]);
  const[warning,setWarning] = useState(false);

  // for showing cart page, using ternary operator for it.
  // true case - homepage, false case - cart page
  const[show, setShow] = useState(true);

  // kahi pe click hone se ye item dikhai de rhi h. ie add to cart pe click hone pe item dikhai denge.
  const handleClick = (item) => {
    // console.log(item);

    // if already present is cart, don't add again item
    let isPresent = false;

    // har ek cart ke items ko dekho
    cart.forEach((product) => {
      // item.id h jo hum naya item add kr rhe h, 
      if(item.id ===  product.id)
        isPresent=true;
    })
    if(isPresent){
      // console.log('Item already present');
      // after 2 second warning will be off
        setWarning(true);
        setTimeout(() => {
          setWarning(false);
        }, 2000);

      // if isPresent return so setCart me item add nhi hogi.
      return
    }

    // ...cart means old items ho, item means ye add ho
    setCart([...cart, item])
  }
  
  return (
    <div>
      {/* when add to cart button clicked will add item to the cart and will add number by using setCart. Ye hoga jb hum add to Cart krne ke baad item ko set krenge */}
      {/* setShow isliye bhej rhe h taki is cart wale icon se hum dusre page pe phunch jaye ie Cart.jsx */}
      <Navbar size={cart.length} setShow={setShow}/>

      {/* handleClick pe kya hoga wo add to cart pe click hone ke bad pta chlega */}
      {
        // jsx used ie show ? if true :if false
        // cart added items as prop
        show ? <Shop handleClick={handleClick} /> : <Cart cart={cart} setCart={setCart}/>
      }

      {/* if warning is there, create a class */}
      {warning && <div className='warning'>
        Item is already present in your cart.
      </div>}
    </div>
  )
}

export default App
