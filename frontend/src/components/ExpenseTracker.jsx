import React, { useState, useEffect } from 'react';
import { IndianRupee, Trash2, Plus, AlertCircle, TrendingUp } from 'lucide-react';
import SVGAnalyticsChart from './SVGAnalyticsChart';

const ExpenseTracker = ({ destinationId, originId, targetBudget }) => {
  const [expenses, setExpenses] = useState([]);
  const [category, setCategory] = useState('Hotel');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');

  const storageKey = `voyager_expenses_${originId || 'local'}_${destinationId}`;

  // Load saved expenses
  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        setExpenses(JSON.parse(saved));
      } else {
        // Mock default seed items for professional look
        const defaultSeeds = [
          { category: 'Hotel', amount: Math.round(targetBudget * 0.25), description: 'Room reservation check-in', id: 1 },
          { category: 'Dining', amount: 850, description: 'Dinner regional cuisine', id: 2 },
          { category: 'Fuel', amount: 1500, description: 'Highway travel fuel refill', id: 3 }
        ];
        setExpenses(defaultSeeds);
        localStorage.setItem(storageKey, JSON.stringify(defaultSeeds));
      }
    } catch (e) {
      console.warn("Local storage blocked or unavailable", e);
    }
  }, [destinationId, originId, targetBudget]);

  const saveExpensesToLocal = (updated) => {
    setExpenses(updated);
    try {
      localStorage.setItem(storageKey, JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const handleAddExpense = (e) => {
    e.preventDefault();
    if (!amount || isNaN(amount) || parseFloat(amount) <= 0) return;

    const newExpense = {
      category,
      amount: parseFloat(amount),
      description: description.trim() || `${category} Expense`,
      id: Date.now()
    };

    const updated = [...expenses, newExpense];
    saveExpensesToLocal(updated);

    // Reset inputs
    setAmount('');
    setDescription('');
  };

  const handleDeleteExpense = (id) => {
    const filtered = expenses.filter(exp => exp.id !== id);
    saveExpensesToLocal(filtered);
  };

  const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const remaining = targetBudget - totalSpent;
  const pctSpent = targetBudget > 0 ? (totalSpent / targetBudget) * 100 : 0;

  // Aggregate values by category for SVG Chart
  const categoriesList = ['Hotel', 'Dining', 'Fuel', 'Tickets', 'Shopping', 'Misc'];
  const aggregatedChartData = categoriesList.map(cat => {
    const sum = expenses
      .filter(e => e.category === cat)
      .reduce((s, e) => s + e.amount, 0);
    return { label: cat, value: sum };
  }).filter(item => item.value > 0);

  // Meter color logic
  const getMeterColor = () => {
    if (pctSpent > 100) return 'var(--accent-red)';
    if (pctSpent > 75) return 'var(--gold-primary)';
    return 'var(--accent-green)';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Spent tracker meters */}
      <div style={{
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid var(--glass-border)',
        borderRadius: '8px',
        padding: '15px'
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', textAlign: 'center', marginBottom: '15px' }}>
          <div>
            <div style={{ fontSize: '0.7rem', opacity: 0.7, textTransform: 'uppercase' }}>Logged Expenses</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 900, color: 'var(--gold-light)' }}>
              ₹{totalSpent.toLocaleString('en-IN')}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '0.7rem', opacity: 0.7, textTransform: 'uppercase' }}>Remaining Limit</div>
            <div style={{ 
              fontSize: '1.4rem', 
              fontWeight: 900, 
              color: remaining < 0 ? 'var(--accent-red)' : 'var(--accent-green)' 
            }}>
              ₹{remaining.toLocaleString('en-IN')}
            </div>
          </div>
        </div>

        {/* Spent Progress Bar */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', opacity: 0.8, marginBottom: '4px' }}>
            <span>Budget used: {Math.round(pctSpent)}%</span>
            <span>Limit: ₹{targetBudget.toLocaleString('en-IN')}</span>
          </div>
          <div style={{ height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ 
              height: '100%', 
              width: `${Math.min(100, pctSpent)}%`, 
              backgroundColor: getMeterColor(),
              transition: 'width 0.4s ease'
            }} />
          </div>
        </div>

        {/* Warning if exceeded */}
        {totalSpent > targetBudget && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            color: 'var(--accent-red)',
            fontSize: '0.75rem',
            marginTop: '10px',
            background: 'rgba(139,38,38,0.1)',
            padding: '8px',
            borderRadius: '4px'
          }}>
            <AlertCircle size={14} />
            Budget limit breached! Please optimize miscellaneous items.
          </div>
        )}
      </div>

      {/* SVG Interactive Analytics Pie Chart */}
      {aggregatedChartData.length > 0 && (
        <div>
          <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--gold-light)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <TrendingUp size={14} /> Category Allocations Chart
          </div>
          <SVGAnalyticsChart data={aggregatedChartData} type="pie" />
        </div>
      )}

      {/* Expense Logger Input Form */}
      <form onSubmit={handleAddExpense} style={{
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(255,255,255,0.05)',
        borderRadius: '6px',
        padding: '12px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px'
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          <div className="form-group" style={{ margin: 0 }}>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="vintage-select"
              style={{ fontSize: '0.75rem', padding: '6px' }}
            >
              {categoriesList.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div className="form-group" style={{ margin: 0 }}>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Amount (₹)"
              className="vintage-select"
              style={{ fontSize: '0.75rem', padding: '6px' }}
              required
            />
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '8px' }}>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description (e.g. Lunch)"
            className="vintage-select"
            style={{ fontSize: '0.75rem', padding: '6px', flex: 1 }}
          />
          <button
            type="submit"
            className="btn-vintage"
            style={{
              padding: '6px 12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'var(--gold-primary)',
              borderColor: 'var(--gold-primary)',
              color: '#fff',
              fontSize: '0.75rem'
            }}
          >
            <Plus size={14} /> Add
          </button>
        </div>
      </form>

      {/* Expenses History List */}
      <div>
        <div className="attractions-title" style={{ fontSize: '0.85rem' }}>Expense Ledger Log</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px', maxHeight: '180px', overflowY: 'auto' }} className="hide-scrollbar">
          {expenses.length === 0 ? (
            <div style={{ fontSize: '0.75rem', opacity: 0.6, fontStyle: 'italic', textAlign: 'center', padding: '15px' }}>
              No items logged yet.
            </div>
          ) : (
            expenses.map(exp => (
              <div 
                key={exp.id}
                style={{
                  background: 'rgba(255,255,255,0.01)',
                  border: '1px solid rgba(255,255,255,0.03)',
                  padding: '8px 12px',
                  borderRadius: '4px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '0.8rem'
                }}
              >
                <div>
                  <div style={{ fontWeight: 600 }}>{exp.description}</div>
                  <span style={{ fontSize: '0.65rem', backgroundColor: 'rgba(214, 175, 90, 0.12)', color: 'var(--gold-light)', padding: '1px 5px', borderRadius: '4px', display: 'inline-block', marginTop: '2px' }}>
                    {exp.category}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <strong style={{ color: 'var(--gold-light)' }}>₹{exp.amount}</strong>
                  <button 
                    onClick={() => handleDeleteExpense(exp.id)}
                    style={{ background: 'none', border: 'none', color: 'var(--accent-red)', cursor: 'pointer', padding: '2px' }}
                    title="Delete item"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

    </div>
  );
};

export default ExpenseTracker;
