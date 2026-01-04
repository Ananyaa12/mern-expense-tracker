import axios from "axios";

export default function TransactionList({ transactions, setTransactions }) {

  const deleteTransaction = async (id) => {
    await axios.delete(`http://localhost:5000/api/transactions/${id}`);
    setTransactions(transactions.filter(t => t._id !== id));
  };

  return (
    <ul style={{ padding: 0 }}>
      {transactions.map(t => (
        <li key={t._id}
          style={{
            listStyle: "none",
            display: "flex",
            justifyContent: "space-between",
            padding: "8px",
            margin: "6px 0",
            background: "#f4f4f4",
            borderRadius: "6px",
            borderRight: t.amount > 0 ? "5px solid green" : "5px solid red"
          }}>
          <span>{t.text}</span>
          <span>
            ₹{t.amount}
            <button
              onClick={() => deleteTransaction(t._id)}
              style={{
                marginLeft: "10px",
                background: "red",
                color: "white",
                border: "none",
                borderRadius: "50%",
                cursor: "pointer"
              }}
            >
              ×
            </button>
          </span>
        </li>
      ))}
    </ul>
  );
}
