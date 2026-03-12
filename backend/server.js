const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// --- Available data ---

// Bank's loan products
app.get('/api/products', (req, res) => {
  res.json([
    {
      id: 'personal',
      name: 'Personal Loan',
      annualRate: 7.0,
      minAmount: 500,
      maxAmount: 15000,
      terms: [12, 24, 36, 48],
      currency: 'KWD',
    },
    {
      id: 'auto',
      name: 'Auto Loan',
      annualRate: 5.5,
      minAmount: 1000,
      maxAmount: 25000,
      terms: [12, 24, 36, 48, 60],
      currency: 'KWD',
    },
    {
      id: 'home',
      name: 'Home Finance',
      annualRate: 4.5,
      minAmount: 20000,
      maxAmount: 100000,
      terms: [60, 120, 180, 240],
      currency: 'KWD',
    },
    {
      id: 'education',
      name: 'Education Loan',
      annualRate: 6.0,
      minAmount: 1000,
      maxAmount: 20000,
      terms: [12, 24, 36, 48, 60],
      currency: 'KWD',
    },
  ]);
});

// Sample customer profile
app.get('/api/customer', (req, res) => {
  res.json({
    name: 'Ahmad',
    monthlySalary: 1200,
    existingMonthlyObligations: 180,
    maxDebtToIncomeRatio: 0.4,
    currency: 'KWD',
  });
});

// Candidate can add their own endpoints below


app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
  console.log('');
  console.log('  GET /api/products   — loan products');
  console.log('  GET /api/customer   — sample customer');
});
