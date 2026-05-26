"use client";
import { useState } from "react";
import "./items.css";
export default function Card() {
    const items = [

        {
            id: 1,
            name: "Leather Shoes",
            price: "$79.99",
            Image: "https://static.vecteezy.com/system/resources/thumbnails/069/714/879/small/elegant-brown-leather-dress-shoes-photo.jpg"
        },
        {
            id: 2,
            name: "Rolex Watch",
            price: "$44.99",
            Image: "https://img3.wallspic.com/previews/3/1/3/6/3/136313/136313-strap-analog_watch-brand-jewellery-watch_accessory-550x310.jpg"

        },
        {
            id: 3,
            name: "Rolex Watch",
            price: "$44.99",
            Image: "https://img3.wallspic.com/previews/3/1/3/6/3/136313/136313-strap-analog_watch-brand-jewellery-watch_accessory-550x310.jpg"

        },
        {
            id: 4,
            name: "Rolex Watch",
            price: "$44.99",
            Image: "https://img3.wallspic.com/previews/3/1/3/6/3/136313/136313-strap-analog_watch-brand-jewellery-watch_accessory-550x310.jpg"

        },
    ];
    
    const [cart, setCart] = useState(0);
    const addToCart = (index: number) => {
        setCart(cart + count[index]);
    }
    const [count, setCount] = useState([0, 0, 0, 0]);
    const increase = (index: number) => {
        const updated = [...count];
        if (updated[index] < 5) {
            updated[index]++;
        }
        setCount(updated);
    }
    const decrease = (index: number) => {
        const updated = [...count];
        if (updated[index] > 0) {
            updated[index]--;
        }
        setCount(updated);
    }



return (

    <main className="item-box">
        <h1>Featured Products</h1>
        
        <div className="cards">
            {items.map((items, index) => (
                <div className="item-card" key={items.id}>
                    <h2>{items.name}</h2>
                    <p>{items.price}</p>
                    <img src={items.Image} alt={items.name} />
                    <div className="count">
                        <div className="counter">
                        <button onClick={() => decrease(index)}>
                            -
                        </button>

                        <p>{count[index]}</p>

                        <button onClick={() => increase(index)}>
                            +
                        </button>
                        </div>
                        <button className="btn" onClick={() => addToCart(index)}>
                            Add to Cart
                        </button>
                    </div>
                    </div>
                    
            ))}
        </div> 
        

        <p className="cart" >items added to cart: {cart}</p>
        
    </main>
)
}



