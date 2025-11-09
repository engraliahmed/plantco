import React from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

export default function ProductsPage() {
    const groups = products.reduce((acc, p) => {
        if (!acc[p.category]) acc[p.category] = [];
        acc[p.category].push(p);
        return acc;
    }, {});

    return (
        <div className="container" style={{ paddingTop: 20 }}>
            <h2>Houseplants</h2>
            {Object.keys(groups).map((cat) => (
                <section key={cat} style={{ marginTop: 20 }}>
                    <h3>{cat}</h3>
                    <div className="product-grid" style={{ marginTop: 10 }}>
                        {groups[cat].map((p) => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>
                </section>
            ))}
        </div>
    );
}
