import Image from "next/image";
import posterImage from "./poster.jpeg";
import "./style.css";
import ProductGrid from "./components/products_page/products";
import Link from "next/link";



export default function Home() {
  return (
    <div className="body">

      <div className="header">
        <div className="title">
          <img className="logo" src="https://cdn-icons-png.flaticon.com/128/12391/12391227.png" alt="" />
          <h1>ShopEasy</h1>
        </div>
        <div>
          <nav className="nav">

            <a href="/">Home</a>
            <a href="/shop">Shop</a>
            <a href="/categories">categories</a>
            <a href="/deals">Deals</a>
            <a href="/about">About Us</a>
            <a href="/contact">Contact</a>
          </nav>
        </div>

        <div className="nav_icons">
          <img className="nav_img" src="https://cdn-icons-png.flaticon.com/128/54/54481.png" alt="" />
          <Link className="route" href="/login_route"><img className="nav_img" src="https://cdn-icons-png.flaticon.com/128/456/456283.png" alt="" /></Link>
          <Link href="/cart_route">
            <img className="nav_img" src="https://cdn-icons-png.flaticon.com/128/3144/3144456.png" alt="cart" />
          </Link>
        </div>

      </div>

      <Image
        className="poster"
        src={posterImage}
        alt="Shop poster"

      />
      <div className="categories">
        <a href="#men"><div className="cat-box">
          <img className="cat-image" src="https://cdn-icons-png.flaticon.com/512/2331/2331716.png" alt="" />
          <p>Men</p></div></a>
        <a href="#women"><div className="cat-box">
          <img className="cat-image" src="https://cdn-icons-png.flaticon.com/128/6997/6997662.png" alt="" />
          <p>Women</p></div></a>
        <a href="#shoes"><div className="cat-box">
          <img className="cat-image" src="https://cdn-icons-png.flaticon.com/128/2742/2742687.png" alt="" />
          <p>Shoes</p></div></a>
        <a href="#accessories"><div className="cat-box" >
          <img className="cat-image" src="https://cdn-icons-png.flaticon.com/128/3674/3674333.png" alt="" />
          <p>Accessories</p></div></a>
        <a href="#home-living"><div className="cat-box">
          <img className="cat-image" src="https://cdn-icons-png.flaticon.com/128/1698/1698720.png" alt="" />
          <p>Home & Living</p></div></a>
        <a href="#beauty"><div className="cat-box">
          <img className="cat-image" src="https://cdn-icons-png.flaticon.com/128/1807/1807383.png" alt="" />
          <p>Beauty</p></div></a>
        <a href="#electronics"><div className="cat-box">
          <img className="cat-image" src="https://cdn-icons-png.flaticon.com/128/4854/4854246.png" alt="" />
          <p>Electronics</p></div></a>
      </div>
      <ProductGrid />


      <div className="route-box">

        <Link className="route" href="/products_route">More Products</Link>
        <Link className="route" href="/items_route">More Items</Link>
        <Link className="route" href="/todo_route">Todo</Link>
      </div>
    </div>
  );
}

