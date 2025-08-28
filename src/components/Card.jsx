import React from "react";
import '../styles/card.css'

// prop me item aa rha h. Prop le lia hmne. so, prop received.
const Card = ({ item, handleClick }) => {

  // used destructuring for good practice
  const {title,author,price,img} = item;
  
  return (
    <div className="cards">
      <div className="image_box">
        {/* while creating own list use relative alt's */}
        <img src={img} alt={title}/>
      </div>
      <div className="details">
        <p>{title}</p>
        <p>{author}</p>
        <p>Price- {price} Rs</p>
        <button onClick={()=> handleClick(item)}>Add to Cart</button>
      </div>
    </div>
  );
};

export default Card;
