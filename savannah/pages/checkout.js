import React, { useState, useEffect } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import CheckoutForm from "../components/CheckoutForm";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Checkout() {
    const router = useRouter();
    const { orderId } = router.query;

    const [orderTotal, setOrderTotal] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!orderId) return;

        const token = localStorage.getItem("token") || "";

        // Fetch Order details so we can securely display the amount to pay
        fetch(`http://localhost:5000/api/orders/${orderId}`, {
            headers: {
                "Authorization": `Bearer ${token}`
            },
        })
            .then((res) => {
                if (!res.ok) throw new Error("Order not found or not authorized");
                return res.json();
            })
            .then((data) => {
                if (data.totalPrice) {
                    setOrderTotal(data.totalPrice);
                    setIsLoading(false);
                }
            })
            .catch(err => {
                console.error("Order Fetch Error:", err);
                setError("Could not load order details.");
                setIsLoading(false);
            });
    }, [orderId]);

    return (
        <div style={{ backgroundColor: "#f9f9f9" }}>
            <Head>
                <title>Checkout | Savannah</title>
            </Head>
            <Navbar />

            <main style={{ padding: "80px 20px", minHeight: "80vh", maxWidth: "800px", margin: "0 auto" }}>
                <h1 style={{ textAlign: "center", marginBottom: "40px", fontSize: "32px", color: "#111" }}>
                    Complete Payment
                </h1>

                {!orderId && isLoading && <p style={{ textAlign: "center" }}>Loading checkout session...</p>}

                {error && (
                    <div style={{ textAlign: "center", color: "#BA1C1C", background: "#FEF2F2", padding: "20px", borderRadius: "8px" }}>
                        <p>{error}</p>
                    </div>
                )}

                {orderId && !isLoading && !error && (
                    <div style={{ display: "flex", flexDirection: "column", gap: "30px", alignItems: "center" }}>
                        <div style={{ background: "#fff", width: "100%", maxWidth: "500px", padding: "20px", borderRadius: "10px", boxShadow: "0 4px 6px rgba(0,0,0,0.04)" }}>
                            <h3 style={{ margin: "0 0 15px", color: "#333", borderBottom: "1px solid #eee", paddingBottom: "15px" }}>Order Summary</h3>
                            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "18px", fontWeight: "600" }}>
                                <span>Total Amount:</span>
                                <span>₹{orderTotal.toLocaleString('en-IN')}</span>
                            </div>
                        </div>

                        <div style={{ width: "100%", maxWidth: "500px" }}>
                            {/* We use our Mock Payment UI to avoid strict Stripe Key requirements in dev */}
                            <CheckoutForm orderId={orderId} amount={orderTotal} />
                        </div>
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
}
