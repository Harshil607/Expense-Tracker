import React, { useState } from "react";

function ExpenseTracker() {
  const [totalIncome, setTotalIncome] = useState(0);
  const [totalExpense, setTotalExpense] = useState(0);
  const balance = totalIncome - totalExpense;
  const [income, setIncome] = useState("");
  const [expense, setExpense] = useState("");
  const [transaction, setTransaction] = useState([]);
  const [showTransactions, setShowTransactions] = useState(false);
  let isDebt = false;

  function handleIncome(event) {
    setIncome(event.target.value);
  }

  function handleExpense(event) {
    setExpense(event.target.value);
  }

  function handleTransaction() {
    const incomeValue = Number(income);
    const expenseValue = Number(expense);

    const date = new Date();

    if (incomeValue > 0) {
      setTransaction((prev) => [
        ...prev,
        {
          date: date.toLocaleString(),
          mode: "Credit",
          amount: incomeValue,
        },
      ]);

      setTotalIncome((prev) => prev + incomeValue);
    }

    if (expenseValue > 0) {
      setTransaction((prev) => [
        ...prev,
        {
          date: date.toLocaleString(),
          mode: "Debit",
          amount: expenseValue,
        },
      ]);

      setTotalExpense((prev) => prev + expenseValue);
    }

    setIncome("");
    setExpense("");
  }

  console.log(transaction);

  if (balance < 0) {
    isDebt = true;
  } else {
    isDebt = false;
  }

  return (
    <div className="Expense-Tracker">
      <h1>Expense Tracker</h1>
      <div className="Net-Balance">
        <h1>Balance: ${balance}</h1>
        <h2>Total Income: ${totalIncome}</h2>
        <h2>Total Expense: ${totalExpense}</h2>
      </div>
      <div className="Add-Expense">
        <input
          type="number"
          placeholder="Enter Your Expenses here"
          value={expense}
          onChange={handleExpense}
        />

        <input
          type="number"
          placeholder="Enter Your Income here"
          value={income}
          onChange={handleIncome}
        />
        <button onClick={handleTransaction}>Add Transaction</button>
      </div>
      {isDebt && (
        <h1 style={{ color: "red" }}>You are ${balance * -1} in Debt!</h1>
      )}
      <h2>Transaction History</h2>

      <button
        className="history-btn"
        onClick={() => setShowTransactions((prev) => !prev)}>
        {showTransactions ? "Hide Transactions" : "Show Transactions"}
      </button>

      {showTransactions && (
        <div className="transaction-history">
          <h2>Transaction History</h2>

          {transaction.length === 0 ? (
            <p>No transactions yet.</p>
          ) : (
            transaction.map((t, index) => (
              <div className="transaction-card" key={index}>
                <div>
                  <strong>{t.mode}</strong>
                  <p>{t.date}</p>
                </div>

                <span
                  className={
                    t.mode === "Credit" ? "credit-amount" : "debit-amount"
                  }>
                  ${t.amount}
                </span>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default ExpenseTracker;
