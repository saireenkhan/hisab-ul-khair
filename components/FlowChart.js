'use client';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend, ResponsiveContainer } from 'recharts';

export default function FlowChart() {
  const data = [
    { month: 'Jan', income: 42000, expense: 18000, net: 24000 },
    { month: 'Feb', income: 55000, expense: 22000, net: 33000 },
    { month: 'Mar', income: 68000, expense: 31000, net: 37000 },
    { month: 'Apr', income: 72000, expense: 28000, net: 44000 },
    { month: 'May', income: 65000, expense: 35000, net: 30000 },
    { month: 'Jun', income: 89000, expense: 42000, net: 47000 },
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 rounded-lg shadow-lg border">
          <p className="font-bold text-gray-800">{label}</p>
          <p className="text-green-600">Income: RS {payload[0].value.toLocaleString()}</p>
          <p className="text-red-600">Expense: RS {payload[1].value.toLocaleString()}</p>
          <p className="text-blue-600">Net: RS {(payload[0].value - payload[1].value).toLocaleString()}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="month" stroke="#666" />
          <YAxis stroke="#666" />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          <Bar 
            dataKey="income" 
            name="Monthly Income" 
            fill="#10b981" 
            radius={[4, 4, 0, 0]}
            barSize={30}
          />
          <Bar 
            dataKey="expense" 
            name="Monthly Expenses" 
            fill="#ef4444" 
            radius={[4, 4, 0, 0]}
            barSize={30}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}