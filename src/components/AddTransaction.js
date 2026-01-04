import axios from "axios";
import { useState } from "react";

export default function AddTransaction({ setTransactions }) {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");

  const submit = async () => {
    if (!text || !amount) return alert("Enter details");

    const res = await axios.post("http://localhost:5000/api/transactions", {
      text,
      amount: Number(amount)
    });

    setTransactions(prev => [res.data, ...prev]);
    setText("");
    setAmount("");
  };

  return (
    <div>
      <input
        value={text}
        placeholder="Description"
        onChange={e => setText(e.target.value)}
        style={{ width: "100%", padding: "10px", margin: "8px 0" }}
      />
      <input
        value={amount}
        placeholder="+ Income | - Expense"
        onChange={e => setAmount(e.target.value)}
        style={{ width: "100%", padding: "10px", margin: "8px 0" }}
      />
      <button
        onClick={submit}
        style={{
          width: "100%",
          padding: "10px",
          background: "#667eea",
          color: "white",
          border: "none",
          borderRadius: "8px",
          fontWeight: "bold"
        }}
      >
        ➕ Add Transaction
      </button>
    </div>
  );
}
