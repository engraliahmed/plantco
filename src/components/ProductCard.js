import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/cartSlice";

export default function ProductCard({ product }) {
    const dispatch = useDispatch();
    const inCart = useSelector((s) => !!s.cart.items[product.id]);

    const handleAdd = () => {
        dispatch(addToCart(product));
    };

    return (
        <div className="card">
            <img src={product.thumbnail} alt={product.name} />
            <h4 style={{ margin: "10px 0 6px" }}>{product.name}</h4>
            <p style={{ margin: "0 0 12px", color: "var(--muted)" }}>
                ${product.price.toFixed(2)}
            </p>
            <button className="btn" onClick={handleAdd} disabled={inCart}>
                {inCart ? "Added" : "Add to Cart"}
            </button>
        </div>
    );
}
