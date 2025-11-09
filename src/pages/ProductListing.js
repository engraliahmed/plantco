// src/pages/ProductListing.js
import React from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

export default function ProductListing() {
    // group products by category
    const groups = products.reduce((acc, p) => {
        if (!acc[p.category]) acc[p.category] = [];
        acc[p.category].push(p);
        return acc;
    }, {});

    return (
        <div style={{ padding: 20 }}>
            <h2>Houseplants</h2>
            {Object.keys(groups).map((cat) => (
                <section key={cat} style={{ marginTop: 18 }}>
                    <h3>{cat}</h3>
                    <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                        {groups[cat].map((p) => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>
                </section>
            ))}
        </div>
    );
}
