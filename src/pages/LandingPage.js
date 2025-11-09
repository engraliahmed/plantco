import React from "react";
import { Link } from "react-router-dom";

export default function LandingPage() {
    return (
        <div className="landing">
            <div className="card" style={{ padding: 28 }}>
                <h1 style={{ color: "var(--accent)", fontSize: 40, margin: 0 }}>
                    PlantCo
                </h1>
                <p style={{ marginTop: 12, color: "var(--muted)" }}>
                    We bring nature home — curated houseplants for every space
                    and skill level.
                </p>
                <div style={{ marginTop: 20 }}>
                    <Link to="/products" className="btn">
                        Get Started
                    </Link>
                </div>
            </div>
        </div>
    );
}
