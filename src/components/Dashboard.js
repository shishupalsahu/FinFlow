import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

// --- FAKE MOCK DATA ---
const balanceData = [
  { name: 'Jan', balance: 4000 },
  { name: 'Feb', balance: 3000 },
  { name: 'Mar', balance: 5000 },
  { name: 'Apr', balance: 4500 },
  { name: 'May', balance: 6000 },
  { name: 'Jun', balance: 7000 },
];

const spendingData = [
  { name: 'Housing', value: 1200 },
  { name: 'Food', value: 500 },
  { name: 'Transport', value: 200 },
  { name: 'Entertainment', value: 300 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const Dashboard = ({ role }) => {
  return (
    <div className="space-y-6">
      
      {/* 1. Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="text-gray-500 text-sm font-medium">Total Balance</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">$7,000</p>
        </div>
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="text-gray-500 text-sm font-medium">Monthly Income</h3>
          <p className="text-3xl font-bold text-green-600 mt-2">+$3,200</p>
        </div>
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="text-gray-500 text-sm font-medium">Monthly Expenses</h3>
          <p className="text-3xl font-bold text-red-600 mt-2">-$2,200</p>
        </div>
      </div>

      {/* 2. Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Line Chart: Balance Trend */}
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Balance Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={balanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `$${value}`} />
                <Tooltip cursor={{ stroke: '#94a3b8', strokeWidth: 1, strokeDasharray: '5 5' }} />
                <Line type="monotone" dataKey="balance" stroke="#2563eb" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart: Spending Breakdown */}
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Spending Breakdown</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={spendingData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {spendingData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `$${value}`} />
              </PieChart>
            </ResponsiveContainer>
            {/* Custom Legend */}
            <div className="flex justify-center gap-4 mt-4 flex-wrap">
              {spendingData.map((entry, index) => (
                <div key={entry.name} className="flex items-center gap-1 text-sm text-gray-600">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }}></div>
                  {entry.name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
// import React from 'react';
// import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
// import Transactions from './Transactions';
// import Insights from './Insights';
// // --- FAKE MOCK DATA ---
// const balanceData = [
//   { name: 'Jan', balance: 4000 },
//   { name: 'Feb', balance: 3000 },
//   { name: 'Mar', balance: 5000 },
//   { name: 'Apr', balance: 4500 },
//   { name: 'May', balance: 6000 },
//   { name: 'Jun', balance: 7000 },
// ];

// const spendingData = [
//   { name: 'Housing', value: 1200 },
//   { name: 'Food', value: 500 },
//   { name: 'Transport', value: 200 },
//   { name: 'Entertainment', value: 300 },
// ];

// const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

// const Dashboard = ({ role }) => {
//   return (
//     <div className="space-y-6">
      
//       {/* 1. Summary Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
//           <h3 className="text-gray-500 text-sm font-medium">Total Balance</h3>
//           <p className="text-3xl font-bold text-gray-900 mt-2">$7,000</p>
//         </div>
//         <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
//           <h3 className="text-gray-500 text-sm font-medium">Monthly Income</h3>
//           <p className="text-3xl font-bold text-green-600 mt-2">+$3,200</p>
//         </div>
//         <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
//           <h3 className="text-gray-500 text-sm font-medium">Monthly Expenses</h3>
//           <p className="text-3xl font-bold text-red-600 mt-2">-$2,200</p>
//         </div>
//       </div>

//       {/* 2. Charts Row */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
//         {/* Line Chart: Balance Trend */}
//         <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
//           <h3 className="text-lg font-semibold mb-4">Balance Trend</h3>
//           <div className="h-64">
//             <ResponsiveContainer width="100%" height="100%">
//               <LineChart data={balanceData}>
//                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
//                 <XAxis dataKey="name" axisLine={false} tickLine={false} />
//                 <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `$${value}`} />
//                 <Tooltip cursor={{ stroke: '#94a3b8', strokeWidth: 1, strokeDasharray: '5 5' }} />
//                 <Line type="monotone" dataKey="balance" stroke="#2563eb" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
//               </LineChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         {/* Pie Chart: Spending Breakdown */}
//         <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
//           <h3 className="text-lg font-semibold mb-4">Spending Breakdown</h3>
//           <div className="h-64">
//             <ResponsiveContainer width="100%" height="100%">
//               <PieChart>
//                 <Pie
//                   data={spendingData}
//                   cx="50%"
//                   cy="50%"
//                   innerRadius={60}
//                   outerRadius={80}
//                   paddingAngle={5}
//                   dataKey="value"
//                 >
//                   {spendingData.map((entry, index) => (
//                     <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//                   ))}
//                 </Pie>
//                 <Tooltip formatter={(value) => `$${value}`} />
//               </PieChart>
//             </ResponsiveContainer>
//             {/* Custom Legend */}
//             <div className="flex justify-center gap-4 mt-4 flex-wrap">
//               {spendingData.map((entry, index) => (
//                 <div key={entry.name} className="flex items-center gap-1 text-sm text-gray-600">
//                   <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }}></div>
//                   {entry.name}
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//        <Transactions role={role} />
//        <Insights />
//     </div>
//   );
// };

// export default Dashboard;