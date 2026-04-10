import React, { useState } from 'react';
import { useRouter } from 'next/router';

export default function CheckoutForm({ orderId, amount }) {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState('');

    const [card, setCard] = useState('');
    const [expiry, setExpiry] = useState('');
    const [cvc, setCvc] = useState('');

    const handleCardChange = (e) => {
        let val = e.target.value.replace(/\D/g, '');
        if (val.length > 16) val = val.slice(0, 16);
        let formatted = val.match(/.{1,4}/g)?.join(' ') || val;
        setCard(formatted);
    };

    const handleExpiryChange = (e) => {
        let val = e.target.value.replace(/\D/g, '');
        if (val.length > 4) val = val.slice(0, 4);
        if (val.length > 2) {
            val = `${val.slice(0, 2)}/${val.slice(2)}`;
        }
        setExpiry(val);
    };

    const handleCvcChange = (e) => {
        let val = e.target.value.replace(/\D/g, '');
        if (val.length > 3) val = val.slice(0, 3);
        setCvc(val);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (card.length < 19 || expiry.length < 5 || cvc.length < 3) {
            setMessage("Please enter valid card details.");
            return;
        }

        setIsLoading(true);
        setMessage('');

        // Simulate Network Delay
        await new Promise(resolve => setTimeout(resolve, 2000));

        try {
            const token = localStorage.getItem("token");
            // Hit our backend to update order to Paid
            const res = await fetch(`http://localhost:5000/api/orders/${orderId}/pay`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({
                    id: `mock_txn_${Math.random().toString(36).substr(2, 9)}`,
                    status: "succeeded",
                    update_time: new Date().toISOString(),
                    payer: { email_address: "customer@example.com" }
                })
            });

            if (res.ok) {
                setMessage('Payment successful! Redirecting...');
                setTimeout(() => {
                    router.push('/profile'); // Redirect to profile or orders page
                }, 1500);
            } else {
                setMessage("Error processing payment with server.");
                setIsLoading(false);
            }
        } catch (err) {
            setMessage("Network error, please try again.");
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{
            display: "flex", flexDirection: "column", gap: "20px",
            background: "#fff", padding: "30px", borderRadius: "12px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.05)", border: "1px solid #eee"
        }}>
            <div style={{ marginBottom: "10px", textAlign: "center" }}>
                <h3 style={{ margin: "0 0 5px" }}>Payment Details</h3>
                <p style={{ color: "#666", fontSize: "14px", margin: 0 }}>Safe & Secure Test Gateway</p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <label style={{ fontSize: "14px", fontWeight: "600", color: "#333" }}>Card Number</label>
                <div style={{ position: "relative" }}>
                    <input
                        type="text"
                        placeholder="0000 0000 0000 0000"
                        value={card}
                        onChange={handleCardChange}
                        style={{
                            width: "100%", padding: "12px 14px", paddingLeft: "40px",
                            borderRadius: "6px", border: "1px solid #ccc", fontSize: "15px",
                            boxSizing: "border-box"
                        }}
                    />
                    <span style={{ position: "absolute", left: "14px", top: "12px", fontSize: "18px" }}>💳</span>
                </div>
            </div>

            <div style={{ display: "flex", gap: "15px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", flex: 1 }}>
                    <label style={{ fontSize: "14px", fontWeight: "600", color: "#333" }}>Expiry Date</label>
                    <input
                        type="text"
                        placeholder="MM/YY"
                        value={expiry}
                        onChange={handleExpiryChange}
                        style={{
                            width: "100%", padding: "12px 14px",
                            borderRadius: "6px", border: "1px solid #ccc", fontSize: "15px",
                            boxSizing: "border-box"
                        }}
                    />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", flex: 1 }}>
                    <label style={{ fontSize: "14px", fontWeight: "600", color: "#333" }}>CVC</label>
                    <input
                        type="text"
                        placeholder="123"
                        value={cvc}
                        onChange={handleCvcChange}
                        style={{
                            width: "100%", padding: "12px 14px",
                            borderRadius: "6px", border: "1px solid #ccc", fontSize: "15px",
                            boxSizing: "border-box"
                        }}
                    />
                </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "5px" }}>
                <label style={{ fontSize: "14px", fontWeight: "600", color: "#333" }}>Name on Card</label>
                <input
                    type="text"
                    placeholder="e.g. Aisha Kapoor"
                    style={{
                        width: "100%", padding: "12px 14px",
                        borderRadius: "6px", border: "1px solid #ccc", fontSize: "15px",
                        boxSizing: "border-box"
                    }}
                />
            </div>

            <button
                disabled={isLoading}
                style={{
                    background: isLoading ? "#4a5d55" : "#2C4A3E",
                    color: "white",
                    border: "none",
                    padding: "16px",
                    borderRadius: "8px",
                    marginTop: "10px",
                    cursor: isLoading ? "not-allowed" : "pointer",
                    fontWeight: "bold",
                    fontSize: "16px",
                    transition: "0.2s"
                }}
            >
                {isLoading ? "Processing Securely..." : `Pay ₹${(amount || 0).toLocaleString('en-IN')}`}
            </button>

            {message && (
                <div style={{
                    color: message.includes('success') ? "#297a48" : "#d93025",
                    textAlign: "center", fontWeight: "500", marginTop: "10px"
                }}>
                    {message}
                </div>
            )}
        </form>
    );
}
