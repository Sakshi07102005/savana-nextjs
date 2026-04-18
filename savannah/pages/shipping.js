import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useCart } from '../context/CartContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function ShippingPage() {
    const router = useRouter();
    const { cart, cartTotal, showToast, clearCart } = useCart();
    
    // Recalculate totals
    const discount = 0; // Keeping simple, you could read promo state if stored in context
    const shippingPrice = cartTotal > 2999 ? 0 : 199;
    const taxPrice = Math.round((cartTotal - discount) * 0.18);
    const totalPrice = cartTotal - discount + shippingPrice + taxPrice;

    const [isOldUser, setIsOldUser] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [address, setAddress] = useState({
        street: '',
        city: '',
        postalCode: '',
        country: 'India'
    });

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            router.push('/login');
            return;
        }
        if (cart.length === 0) {
            router.push('/cart');
            return;
        }

        const savedAddress = localStorage.getItem('shippingAddress');
        if (savedAddress) {
            setAddress(JSON.parse(savedAddress));
            setIsOldUser(true);
        }
    }, [router, cart.length]);

    const handleChange = (e) => {
        setAddress({ ...address, [e.target.name]: e.target.value });
    };

    const handleCreateOrder = async (e) => {
        e.preventDefault();
        
        if (!address.street || !address.city || !address.postalCode || !address.country) {
            showToast("Please fill all address fields");
            return;
        }

        setIsLoading(true);

        try {
            const token = localStorage.getItem("token");
            // Save address for future use
            localStorage.setItem('shippingAddress', JSON.stringify(address));

            // Format items for backend
            const validCartItems = cart.map((i, index) => ({
                product: i._id || i.id ? String(i._id || i.id).padStart(24, '0').slice(-24) : "64b0f9f9e4b0000000000000",
                name: i.name || `Product ${index}`,
                qty: i.qty || 1,
                price: i.price || 0,
                img: i.img || ""
            }));

            const orderRes = await fetch("http://localhost:5000/api/orders", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({
                    orderItems: validCartItems,
                    shippingAddress: address,
                    paymentMethod: "Stripe",
                    taxPrice: taxPrice || 0,
                    shippingPrice: shippingPrice || 0,
                    totalPrice: totalPrice || 0
                })
            });

            const orderData = await orderRes.json();

            if (orderRes.ok && orderData._id) {
                clearCart();
                router.push(`/checkout?orderId=${orderData._id}`);
            } else {
                showToast("Error creating order: " + (orderData.message || "Unknown error"));
                setIsLoading(false);
            }
        } catch (err) {
            console.error(err);
            showToast("Network Error.");
            setIsLoading(false);
        }
    };

    return (
        <div style={{ backgroundColor: "#f9f9f9" }}>
            <Head><title>Shipping Address | Savannah</title></Head>
            <Navbar />

            <main style={{ padding: "80px 20px", minHeight: "80vh", maxWidth: "600px", margin: "0 auto" }}>
                <h1 style={{ textAlign: "center", marginBottom: "30px", fontSize: "32px", color: "#111" }}>
                    Shipping Details
                </h1>

                <form onSubmit={handleCreateOrder} style={{
                    display: "flex", flexDirection: "column", gap: "20px",
                    background: "#fff", padding: "30px", borderRadius: "12px",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.05)", border: "1px solid #eee"
                }}>
                    
                    {isOldUser ? (
                        <div style={{ background: "#f0fdf4", padding: "15px", borderRadius: "8px", border: "1px solid #bbf7d0", color: "#166534", marginBottom: "10px" }}>
                            <p style={{ margin: "0 0 5px", fontWeight: "600" }}>Welcome back!</p>
                            <p style={{ margin: 0, fontSize: "14px" }}>Is this the correct address for this order? You can edit it below if needed.</p>
                        </div>
                    ) : (
                        <div style={{ marginBottom: "10px" }}>
                            <p style={{ margin: 0, color: "#666", fontSize: "15px" }}>Please enter your shipping address to proceed.</p>
                        </div>
                    )}

                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                        <label style={{ fontSize: "14px", fontWeight: "600", color: "#333" }}>Street Address</label>
                        <input
                            type="text" name="street"
                            placeholder="123 Savannah St, Apt 4"
                            value={address.street} onChange={handleChange} required
                            style={{ padding: "12px 14px", borderRadius: "6px", border: "1px solid #ccc", fontSize: "15px" }}
                        />
                    </div>

                    <div style={{ display: "flex", gap: "15px" }}>
                        <div style={{ display: "flex", flexDirection: "column", gap: "8px", flex: 2 }}>
                            <label style={{ fontSize: "14px", fontWeight: "600", color: "#333" }}>City</label>
                            <input
                                type="text" name="city" placeholder="Mumbai"
                                value={address.city} onChange={handleChange} required
                                style={{ padding: "12px 14px", borderRadius: "6px", border: "1px solid #ccc", fontSize: "15px" }}
                            />
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "8px", flex: 1 }}>
                            <label style={{ fontSize: "14px", fontWeight: "600", color: "#333" }}>Postal Code</label>
                            <input
                                type="text" name="postalCode" placeholder="400001"
                                value={address.postalCode} onChange={handleChange} required
                                style={{ padding: "12px 14px", borderRadius: "6px", border: "1px solid #ccc", fontSize: "15px" }}
                            />
                        </div>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                        <label style={{ fontSize: "14px", fontWeight: "600", color: "#333" }}>Country</label>
                        <input
                            type="text" name="country" placeholder="India"
                            value={address.country} onChange={handleChange} required
                            style={{ padding: "12px 14px", borderRadius: "6px", border: "1px solid #ccc", fontSize: "15px" }}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        style={{
                            background: isLoading ? "#4a5d55" : "#2C4A3E", color: "white",
                            border: "none", padding: "16px", borderRadius: "8px", marginTop: "10px",
                            cursor: isLoading ? "not-allowed" : "pointer", fontWeight: "bold",
                            fontSize: "16px", transition: "0.2s"
                        }}
                    >
                        {isLoading ? "Preparing Order..." : "Confirm & Proceed to Payment"}
                    </button>
                </form>
            </main>
            <Footer />
        </div>
    );
}
