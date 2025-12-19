import { useState } from 'react';
import { Plus } from 'lucide-react';
import { createExpense } from "../services/expenses";
import { createIncome } from "../services/incomes";

interface TransactionFormProps {
  onTransactionAdded: (transaction: any) => void;
  isDarkMode: boolean;
}

const incomeCategories = ['Зарплата', 'Фріланс', 'Інвестиції', 'Подарунок', 'Інше'];
const expenseCategories = ['Їжа', 'Транспорт', 'Житло', 'Розваги', 'Здоров\'я', 'Одяг', 'Інше'];

export function TransactionForm({ onTransactionAdded, isDarkMode }: TransactionFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const categories = type === 'income' ? incomeCategories : expenseCategories;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !category) return;

    try {
      const transactionData = {
        name: category,
        amount: Number(amount),
        date,
        description,
      };

      let created;
      if (type === "expense") {
        created = await createExpense(transactionData);
      } else {
        created = await createIncome(transactionData);
      }

      onTransactionAdded({
        id: created.id,
        type,
        name: category,
        amount: Number(amount),
        date,
        description,
      });

      setAmount('');
      setCategory('');
      setDescription('');
      setIsOpen(false);
    } catch (err) {
      console.error("Error creating transaction:", err);
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="w-full bg-indigo-600 text-white py-4 px-6 rounded-xl hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2 shadow-lg"
      >
        <Plus className="w-5 h-5" />
        Додати транзакцію
      </button>
    );
  }

  return (
    <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-sm p-6`}>
      <h2 className={`mb-4 ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>Нова транзакція</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => { setType('expense'); setCategory(''); }}
            className={`flex-1 py-3 px-4 rounded-lg ${type === 'expense' ? 'bg-red-100 text-red-700 border-2 border-red-300' : 'bg-gray-100 text-gray-600'}`}
          >
            Витрата
          </button>
          <button
            type="button"
            onClick={() => { setType('income'); setCategory(''); }}
            className={`flex-1 py-3 px-4 rounded-lg ${type === 'income' ? 'bg-green-100 text-green-700 border-2 border-green-300' : 'bg-gray-100 text-gray-600'}`}
          >
            Дохід
          </button>
        </div>

        <div>
          <label className={`block mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Сума (₴)</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg ${isDarkMode ? 'bg-gray-700 border-gray-600 text-gray-200' : 'border-gray-300'}`}
            required
          />
        </div>

        <div>
          <label className={`block mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Категорія</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg ${isDarkMode ? 'bg-gray-700 border-gray-600 text-gray-200' : 'border-gray-300'}`}
            required
          >
            <option value="">Оберіть категорію</option>
            {categories.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>

        <div>
          <label className={`block mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Опис</label>
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg ${isDarkMode ? 'bg-gray-700 border-gray-600 text-gray-200' : 'border-gray-300'}`}
          />
        </div>

        <div>
          <label className={`block mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Дата</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg ${isDarkMode ? 'bg-gray-700 border-gray-600 text-gray-200' : 'border-gray-300'}`}
            required
          />
        </div>

        <div className="flex gap-3">
          <button type="button" onClick={() => setIsOpen(false)} className="flex-1 py-3 px-4 border rounded-lg">
            Скасувати
          </button>
          <button type="submit" className="flex-1 py-3 px-4 bg-indigo-600 text-white rounded-lg">
            Додати
          </button>
        </div>
      </form>
    </div>
  );
}
