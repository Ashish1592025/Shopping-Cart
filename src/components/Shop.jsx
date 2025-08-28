import React from "react";
import list from "../list";
import Card from './Card';

const Shop = ({handleClick}) => {
  return (
    <section>
      {list.map((item) => {
        // console.log(item);
        // sending this data to Card component for code clarity

        // card me jo item h wo item ke zriye bhej do (item naam se). puri item bhej rhe h hum. Key isiliye bhejte h kyoki key maangti h react warning deti h baar baar apne key nhi di. As a props hm do cheez bhej rhe h. Yha component ke zriye prop bhej rhe h.
        // card ko jum prop bhej rhe h handleclick
        return <Card item={item} key={item.id} handleClick={handleClick}/>
      })}
    </section>
  );
};

export default Shop;
