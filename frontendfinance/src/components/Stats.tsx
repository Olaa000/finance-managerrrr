import {
  PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from 'recharts';
import { jwtDecode } from "jwt-decode";
interface StatsProps {
  transactions: any[];
  isDarkMode: boolean;
}

const COLORS = [
  '#6366f1', '#ec4899', '#f59e0b',
  '#10b981', '#8b5cf6', '#ef4444', '#06b6d4'
];

export function Stats({ transactions, isDarkMode }: StatsProps) {

  // ---------- ВИТРАТИ ПО КАТЕГОРІЯХ ----------
  const expensesByCategory = transactions
    .filter(t => t.type === "expense")
    .reduce((acc: any, t) => {
      const category = t.name || t.category;
      acc[category] = (acc[category] || 0) + t.amount;
      return acc;
    }, {});

  const categoryData = Object.entries(expensesByCategory).map(
    ([name, value]) => ({ name, value })
  );

  // ---------- ДОХІД / ВИТРАТА ПО МІСЯЦЯХ ----------
  const monthly = transactions.reduce((acc: any, t) => {
    const m = new Date(t.date).toLocaleDateString('uk-UA', { month: 'short' });

    if (!acc[m]) acc[m] = { month: m, income: 0, expense: 0 };

    if (t.type === "income") acc[m].income += t.amount;
    else acc[m].expense += t.amount;

    return acc;
  }, {});

  const timelineData = Object.values(monthly);

  if (transactions.length === 0) {
    return (
      <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-12 text-center`}>
        <div className={isDarkMode ? 'text-gray-500' : 'text-gray-400'}>
          Немає даних для статистики
        </div>
        <p className={isDarkMode ? 'text-gray-600' : 'text-gray-500'}>
          Додайте транзакції для перегляду статистики
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* ------- PIE CHART ------- */}
      {categoryData.length > 0 && (
        <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-6`}>
          <h2 className={`${isDarkMode ? 'text-gray-100' : 'text-gray-900'} mb-6`}>
            Витрати за категоріями
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) =>
                      `${name} ${(percent * 100).toFixed(0)}%`
                    }
                  >
                    {categoryData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v: number) => `${v} ₴`} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-3">
              {categoryData.map((c, i) => {
                const total = categoryData.reduce((s, x) => s + x.value, 0);
                const percent = (c.value / total) * 100;

                return (
                  <div key={c.name} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-4 h-4 rounded"
                          style={{ backgroundColor: COLORS[i % COLORS.length] }}
                        />
                        <span className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>
                          {c.name}
                        </span>
                      </div>
                      <span className={isDarkMode ? 'text-gray-100' : 'text-gray-900'}>
                        {c.value.toLocaleString('uk-UA')} ₴
                      </span>
                    </div>

                    <div className={`w-full h-2 rounded-full ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                      <div
                        className="h-2 rounded-full"
                        style={{
                          width: `${percent}%`,
                          backgroundColor: COLORS[i % COLORS.length]
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      )}

      {/* ------- BAR CHART ------- */}
      {timelineData.length > 0 && (
        <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-6`}>
          <h2 className={`${isDarkMode ? 'text-gray-100' : 'text-gray-900'} mb-6`}>
            Доходи vs Витрати
          </h2>

          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={timelineData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(v: number) => `${v} ₴`} />
                <Legend />
                <Bar dataKey="income" name="Доходи" fill="#10b981" />
                <Bar dataKey="expense" name="Витрати" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </div>

        </div>
      )}

    </div>
  );
}
