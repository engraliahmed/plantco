import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increaseQty, decreaseQty, removeItem } from "../redux/cartSlice";
import { Link } from "react-router-dom";

export default function CartPage() {
    const itemsObj = useSelector((s) => s.cart.items);
    const totalQty = useSelector((s) => s.cart.totalQuantity);
    const totalPrice = useSelector((s) => s.cart.totalPrice);
    const dispatch = useDispatch();
    const items = Object.values(itemsObj);

    return (
        <div className="container" style={{ paddingTop: 20 }}>
            <h2>Shopping Cart</h2>
            <p className="muted">Total items: {totalQty}</p>
            <p className="muted">Total price: ${totalPrice.toFixed(2)}</p>

            {items.length === 0 ? (
                <div style={{ marginTop: 20 }}>
                    <p>Your cart is empty.</p>
                    <Link to="/products">
                        <button className="btn">Continue Shopping</button>
                    </Link>
                </div>
            ) : (
                <div style={{ marginTop: 10 }}>
                    {items.map((entry) => (
                        <div key={entry.product.id} className="cart-row">
                            <img
                                src={entry.product.thumbnail}
                                alt=""
                                style={{
                                    width: 80,
                                    height: 80,
                                    borderRadius: 6,
                                }}
                            />
                            <div style={{ flex: 1 }}>
                                <h4 style={{ margin: 0 }}>
                                    {entry.product.name}
                                </h4>
                                <p
                                    className="muted"
                                    style={{ margin: "6px 0" }}
                                >
                                    Unit price: $
                                    {entry.product.price.toFixed(2)}
                                </p>
                                <p className="muted" style={{ margin: 0 }}>
                                    Quantity: {entry.quantity}
                                </p>
                            </div>

                            <div
                                style={{
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: 8,
                                }}
                            >
                                <button
                                    className="btn"
                                    onClick={() =>
                                        dispatch(increaseQty(entry.product.id))
                                    }
                                >
                                    +
                                </button>
                                <button
                                    className="btn"
                                    onClick={() =>
                                        dispatch(decreaseQty(entry.product.id))
                                    }
                                >
                                    -
                                </button>
                                <button
                                    style={{
                                        background: "#ff5252",
                                        color: "#fff",
                                        border: "none",
                                        padding: "8px 10px",
                                        borderRadius: 8,
                                    }}
                                    onClick={() =>
                                        dispatch(removeItem(entry.product.id))
                                    }
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}

                    <div style={{ marginTop: 20 }} className="space-between">
                        <div>
                            <button
                                className="btn"
                                onClick={() => alert("Checkout Coming Soon!")}
                            >
                                Checkout
                            </button>
                        </div>
                        <div style={{ textAlign: "right" }}>
                            <Link to="/products">
                                <button
                                    className="btn"
                                    style={{ background: "#777" }}
                                >
                                    Continue Shopping
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
