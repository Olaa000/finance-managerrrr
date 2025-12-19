import { Trash2, Calendar, Tag } from 'lucide-react';
import { deleteExpense } from "../services/expenses";
import { deleteIncome } from "../services/incomes";

interface TransactionListProps {
  transactions: any[];
  onTransactionDeleted: () => void;
  isDarkMode: boolean;
}

export function TransactionList({ transactions, onTransactionDeleted, isDarkMode }: TransactionListProps) {

  const handleDelete = async (t: any) => {
    try {
      if (t.type === "income") {
        await deleteIncome(t.id);
      } else {
        await deleteExpense(t.id);
      }
      onTransactionDeleted();
    } catch (err) {
      console.error(err);
    }
  };

  if (transactions.length === 0) {
    return (
      <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-sm p-12 text-center`}>
        <div className={isDarkMode ? 'text-gray-500 mb-2' : 'text-gray-400 mb-2'}>Немає транзакцій</div>
        <p className={isDarkMode ? 'text-gray-600' : 'text-gray-500'}>
          Додайте свою першу транзакцію, щоб почати відстежувати фінанси
        </p>
      </div>
    );
  }

  return (
    <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-sm overflow-hidden`}>
      <div className={`divide-y ${isDarkMode ? 'divide-gray-700' : 'divide-gray-100'}`}>

        {transactions.map((transaction) => (
          <div
            key={transaction.id}
            className={`p-4 flex items-center gap-4 transition-colors ${
              isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'
            }`}
          >

            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                transaction.type === 'income'
                  ? 'bg-green-100 text-green-600'
                  : 'bg-red-100 text-red-600'
              }`}
            >
              <Tag className="w-6 h-6" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <div className={isDarkMode ? 'text-gray-100' : 'text-gray-900'}>
                  {transaction.name || transaction.category}
                </div>

                <div
                  className={`px-2 py-0.5 rounded text-xs ${
                    transaction.type === 'income'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {transaction.type === 'income' ? 'Дохід' : 'Витрата'}
                </div>
              </div>

              {transaction.description && (
                <div className={`text-sm truncate ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {transaction.description}
                </div>
              )}

              <div
                className={`flex items-center gap-1 text-sm mt-1 ${
                  isDarkMode ? 'text-gray-500' : 'text-gray-400'
                }`}
              >
                <Calendar className="w-3 h-3" />
                {new Date(transaction.date).toLocaleDateString('uk-UA')}
              </div>
            </div>

            <div
              className={`text-xl ${
                transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {transaction.type === 'income' ? '+' : '-'}
              {transaction.amount.toLocaleString('uk-UA')} ₴
            </div>

            <button
              onClick={() => handleDelete(transaction)}
              className={`p-2 rounded-lg transition-colors group ${
                isDarkMode ? 'hover:bg-gray-600' : 'hover:bg-red-50'
              }`}
            >
              <Trash2
                className={`w-5 h-5 ${
                  isDarkMode
                    ? 'text-gray-500 group-hover:text-red-400'
                    : 'text-gray-400 group-hover:text-red-600'
                }`}
              />
            </button>

          </div>
        ))}

      </div>
    </div>
  );
}
