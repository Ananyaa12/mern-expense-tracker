import React, { useEffect, useState } from "react";
import axios from "axios";
import AddTransaction from "./components/AddTransaction";
import Balance from "./components/Balance";
import TransactionList from "./components/TransactionList";
import ExpenseChart from "./components/ExpenseChart";
import { FaSyncAlt } from "react-icons/fa"; // Icon for reset

function App() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/transactions")
      .then(res => setTransactions(res.data))
      .catch(err => console.error("Error fetching transactions:", err));
  }, []);

  const resetAll = async () => {
    await axios.delete("http://localhost:5000/api/transactions");
    setTransactions([]);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #fd9cc8ff, #95dcffff)",
      padding: "50px 20px",
      fontFamily: "'Poppins', sans-serif",
    }}>
      <div style={{
        maxWidth: "600px",
        margin: "auto",
        background: "#ffffff",
        padding: "30px 35px",
        borderRadius: "20px",
        boxShadow: "0 15px 35px rgba(0,0,0,0.1)",
        transition: "0.3s",
      }}>
        <h1 style={{
          textAlign: "center",
          marginBottom: "25px",
          color: "#331f67ff",
          fontWeight: "600",
          letterSpacing: "1px",
        }}>
          💸 My Expense Tracker
        </h1>

        {/* Balance Card */}
        <div style={{
          background: "linear-gradient(145deg, #fb35a8ff, #f923a0ff)",
          padding: "20px",
          borderRadius: "15px",
          boxShadow: "5px 5px 20px rgba(0,0,0,0.05), -5px -5px 20px rgba(255,255,255,0.3)",
          marginBottom: "20px",
        }}>
          <Balance transactions={transactions} />
        </div>

        {/* Chart Card */}
        <div style={{
          background: "linear-gradient(145deg, #2195fbff, #3e64faff)",
          padding: "20px",
          borderRadius: "15px",
          boxShadow: "5px 5px 20px rgba(0,0,0,0.05), -5px -5px 20px rgba(8, 8, 8, 0.3)",
          marginBottom: "25px",
        }}>
          <ExpenseChart transactions={transactions} />
        </div>

        {/* Add Transaction */}
        <AddTransaction setTransactions={setTransactions} />

        {/* Reset Button */}
        <button
          onClick={resetAll}
          style={{
            width: "100%",
            padding: "12px",
            margin: "25px 0",
            background: "linear-gradient(135deg, #ff758c, #ff7eb3)",
            color: "#020202ff",
            border: "none",
            borderRadius: "12px",
            fontWeight: "600",
            fontSize: "16px",
            cursor: "pointer",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "8px",
            boxShadow: "0 8px 20px rgba(255,118,140,0.4)",
            transition: "0.3s",
          }}
          onMouseOver={e => e.currentTarget.style.transform = "scale(1.03)"}
          onMouseOut={e => e.currentTarget.style.transform = "scale(1)"}
        >
          <FaSyncAlt /> Reset All Transactions
        </button>

        {/* Transactions List */}
        <div style={{
          background: "#f7f7f7",
          padding: "15px",
          borderRadius: "15px",
          boxShadow: "inset 0 0 10px rgba(0,0,0,0.05)"
        }}>
          <TransactionList
            transactions={transactions}
            setTransactions={setTransactions}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
