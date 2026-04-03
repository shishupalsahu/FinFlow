import React, { useState } from 'react';
import { Search, Plus } from 'lucide-react';

// Fake starting data
const initialTransactions = [
  { id: 1, date: '2026-04-01', description: 'Whole Foods Market', amount: 150, category: 'Food', type: 'expense' },
  { id: 2, date: '2026-04-02', description: 'TechCorp Salary', amount: 3200, category: 'Income', type: 'income' },
  { id: 3, date: '2026-04-03', description: 'Monthly Rent', amount: 1200, category: 'Housing', type: 'expense' },
  { id: 4, date: '2026-04-03', description: 'Uber Rides', amount: 45, category: 'Transport', type: 'expense' },
];

const Transactions = ({ role }) => {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [searchTerm, setSearchTerm] = useState('');

  // Filtering logic based on search term
  const filteredTransactions = transactions.filter(t => 
    t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Simple function to simulate adding a transaction (Admin only)
  const handleAddTransaction = (e) => {
    e.preventDefault();
    const newTx = {
      id: Date.now(),
      date: new Date().toISOString().split('T')[0], // Today's date
      description: 'New Transaction',
      amount: 100,
      category: 'Misc',
      type: 'expense'
    };
    setTransactions([newTx, ...transactions]);
    alert("New transaction added successfully!");
  };

  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm mt-6">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6 gap-4">
        <h3 className="text-lg font-semibold">Recent Transactions</h3>
        
        <div className="flex items-center gap-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search transactions..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Role-Based Add Button: Only shows if user is Admin */}
          {role === 'Admin' && (
            <button 
              onClick={handleAddTransaction}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700 transition-colors"
            >
              <Plus size={16} /> Add 
            </button>
          )}
        </div>
      </div>

      {/* Transactions Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 text-gray-500 text-sm">
              <th className="pb-3 font-medium">Date</th>
              <th className="pb-3 font-medium">Description</th>
              <th className="pb-3 font-medium">Category</th>
              <th className="pb-3 font-medium text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((tx) => (
                <tr key={tx.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors">
                  <td className="py-4 text-sm text-gray-600">{tx.date}</td>
                  <td className="py-4 text-sm font-medium text-gray-900">{tx.description}</td>
                  <td className="py-4 text-sm">
                    <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                      {tx.category}
                    </span>
                  </td>
                  <td className={`py-4 text-sm font-bold text-right ${tx.type === 'income' ? 'text-green-600' : 'text-gray-900'}`}>
                    {tx.type === 'income' ? '+' : '-'}${tx.amount}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="py-8 text-center text-gray-500 text-sm">
                  No transactions found matching "{searchTerm}"
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Transactions;