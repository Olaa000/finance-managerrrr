import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';

interface BalanceProps {
  transactions: any[];
  isDarkMode: boolean;
}

export function Balance({ transactions, isDarkMode }: BalanceProps) {

  const income = transactions
    .filter(t => t.type === "income")
    .reduce((s, t) => s + t.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((s, t) => s + t.amount, 0);

  const balance = income - expense;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      {/* Balances EXACT DESIGN KEPT */}
      <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-indigo-200">Баланс</span>
          <Wallet className="w-5 h-5 text-indigo-200" />
        </div>
        <div className="text-3xl">{balance.toLocaleString('uk-UA')} ₴</div>
      </div>

      <div className={`${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-green-100'} rounded-xl p-6 shadow-sm border`}>
        <div className="flex items-center justify-between mb-2">
          <span className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>Доходи</span>
          <div className="bg-green-100 p-2 rounded-lg">
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>
        </div>
        <div className="text-3xl text-green-600">+{income.toLocaleString('uk-UA')} ₴</div>
      </div>

      <div className={`${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-red-100'} rounded-xl p-6 shadow-sm border`}>
        <div className="flex items-center justify-between mb-2">
          <span className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>Витрати</span>
          <div className="bg-red-100 p-2 rounded-lg">
            <TrendingDown className="w-5 h-5 text-red-600" />
          </div>
        </div>
        <div className="text-3xl text-red-600">-{expense.toLocaleString('uk-UA')} ₴</div>
      </div>
    </div>
  );
}
