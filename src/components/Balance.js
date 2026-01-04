export default function Balance({ transactions }) {
  const total = transactions.reduce((a, t) => a + t.amount, 0);

  return (
    <h3 style={{ textAlign: "center", margin: "15px 0" }}>
      Total Balance: ₹{total}
    </h3>
  );
}
