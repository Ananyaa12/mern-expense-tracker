import { Pie } from "react-chartjs-2";
import "chart.js/auto";

export default function ExpenseChart({ transactions }) {
  const income = transactions.filter(t => t.amount > 0)
    .reduce((a, t) => a + t.amount, 0);

  const expense = transactions.filter(t => t.amount < 0)
    .reduce((a, t) => a + Math.abs(t.amount), 0);

  return (
    <Pie
      data={{
        labels: ["Income", "Expense"],
        datasets: [{
          data: [income, expense],
          backgroundColor: ["#48bb78", "#f56565"]
        }]
      }}
    />
  );
}
