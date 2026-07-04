export default function Card({ title, amount, trend }) {
  const icons = {
    'Total Donations': '💰',
    'Monthly Income': '📈',
    'Expenses': '📊',
    'Total Donors': '👥',
    'Pending Bills': '⏳',
    'Active Campaigns': '🎯'
  };

  return (
    <div className="bg-gradient-to-br from-white to-gray-50 p-5 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-500 text-sm font-medium mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-900">RS: {amount}</p>
          {trend && (
            <p className={`text-sm mt-2 ${trend.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
              {trend} from last month
            </p>
          )}
        </div>
        <div className="text-2xl">
          {icons[title] || '📊'}
        </div>
      </div>
      <div className="mt-4 h-1 bg-gray-200 rounded-full overflow-hidden">
        <div className={`h-full ${title === 'Expenses' ? 'bg-red-500' : 'bg-green-500'} rounded-full`} style={{ width: '70%' }}></div>
      </div>
    </div>
  );
}