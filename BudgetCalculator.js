import React, { useState } from 'react';
import "./BudgetCalculator.css";

function BudgetCalculator() {
  const [income, setIncome] = useState('');
  const [rent, setRent] = useState('');
  const [food, setFood] = useState('');
  const [transport, setTransport] = useState('');
  const [other, setOther] = useState('');
  const [balance, setBalance] = useState(null);
  const [message, setMessage] = useState('');

  const handleCalculate = () => {
    const vals = [income, rent, food, transport, other].map(v => Number(v));
    if (vals.some(v => isNaN(v) || v <= 0)) {
      alert('All fields must be filled with positive values!');
      setBalance(null);
      setMessage('');
      return;
    }
    const calcBalance = vals[0] - vals[1] - vals[2] - vals[3] - vals[4];
    setBalance(calcBalance);
    setMessage(calcBalance < 0 ? 'You are overspending!' : 'Good job managing your expenses!');
  };

  return (
    <div className="budget-container">
      <h2 className="app-title">
        <span role="img" aria-label="wallet" className="icon-wallet">💸</span> Budget Calculator
      </h2>
      <form className="form-group" onSubmit={e => {e.preventDefault(); handleCalculate();}}>
        <label>
          Monthly Income:
          <input
            type="number"
            value={income}
            onChange={e => setIncome(e.target.value)}
            min="1"
            required
          />
        </label>
        <label>
          Rent/EMI:
          <input
            type="number"
            value={rent}
            onChange={e => setRent(e.target.value)}
            min="1"
            required
          />
        </label>
        <label>
          Food Expenses:
          <input
            type="number"
            value={food}
            onChange={e => setFood(e.target.value)}
            min="1"
            required
          />
        </label>
        <label>
          Transport Expenses:
          <input
            type="number"
            value={transport}
            onChange={e => setTransport(e.target.value)}
            min="1"
            required
          />
        </label>
        <label>
          Other Expenses:
          <input
            type="number"
            value={other}
            onChange={e => setOther(e.target.value)}
            min="1"
            required
          />
        </label>
        <button type="submit" className="primary-btn">Calculate Balance</button>
      </form>
      {balance !== null && (
        <div className="result animated">
          <h3 className={balance < 0 ? "warning" : "success"}>
            Remaining Balance: ₹{balance}
          </h3>
          <p className={balance < 0 ? "warning" : "success"}>{message}</p>
        </div>
      )}
    </div>
  );
}

export default BudgetCalculator;
