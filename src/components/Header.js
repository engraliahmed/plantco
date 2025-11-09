import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaShoppingCart } from "react-icons/fa";

export default function Header() {
    const total = useSelector((s) => s.cart.totalQuantity || 0);

    return (
        <header className="app-header">
            <div className="inner container">
                <Link
                    to="/"
                    style={{
                        fontWeight: 700,
                        color: "var(--accent)",
                        fontSize: 20,
                    }}
                >
                    PlantCo
                </Link>

                <nav className="flex" style={{ gap: 16 }}>
                    <Link to="/products">Products</Link>
                    <Link
                        to="/cart"
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                        }}
                    >
                        <FaShoppingCart />
                        <span style={{ fontWeight: 700 }}>{total}</span>
                    </Link>
                </nav>
            </div>
        </header>
    );
}
