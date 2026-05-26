"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import "./cart.css";

type CartItem = {
    productId: string;
    name: string;
    price: number;
    image: string;
    quantity: number;
};

export default function CartPage() {
    const [items, setItems]     = useState<CartItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const email = localStorage.getItem("userEmail");
        if (!email) { setLoading(false); return; }

        fetch(`/api/cart?email=${email}`)
            .then((r) => r.json())
            .then((data) => { setItems(data.items || []); setLoading(false); });
    }, []);

    const removeItem = async (productId: string) => {
        const userEmail = localStorage.getItem("userEmail");
        const res = await fetch("/api/cart/remove", {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ userEmail, productId }),
        });
        const data = await res.json();
        setItems(data.cart?.items || []);
    };

    const total    = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const subtotal = total;
    const shipping = total > 0 ? 5.99 : 0;

    if (loading) return <p>Loading cart...</p>;

    return (
        <div className="cart-page">
            <h1 className="cart-heading">Your Cart</h1>

            {items.length === 0 ? (
                <div className="cart-empty">
                    <p>Your cart is empty.</p>
                    <Link href="/">Continue Shopping</Link>
                </div>
            ) : (
                <>
                    {items.map((item) => (
                        <div className="cart-item" key={item.productId}>
                            <img src={item.image} alt={item.name} className="cart-item-img" />
                            <div className="cart-item-details">
                                <p className="cart-item-name">{item.name}</p>
                                <p className="cart-item-price">${item.price.toFixed(2)}</p>
                            </div>
                            <span className="cart-item-quantity">Qty: {item.quantity}</span>
                            <span className="cart-item-subtotal">
                                ${(item.price * item.quantity).toFixed(2)}
                            </span>
                            <button
                                className="cart-item-remove"
                                onClick={() => removeItem(item.productId)}
                            >
                                Remove
                            </button>
                        </div>
                    ))}

                    <div className="cart-summary">
                        <div className="cart-summary-row">
                            <span>Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="cart-summary-row">
                            <span>Shipping</span>
                            <span>${shipping.toFixed(2)}</span>
                        </div>
                        <div className="cart-summary-total">
                            <span>Total</span>
                            <span>${(subtotal + shipping).toFixed(2)}</span>
                        </div>
                        <button className="checkout-btn">Proceed to Checkout</button>
                    </div>
                </>
            )}
        </div>
    );
}