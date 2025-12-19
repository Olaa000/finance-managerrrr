import { User, Bell, Sun, Moon, LogOut, Lock } from 'lucide-react';
import { Notification } from '../App';
import { useState, useEffect } from 'react';
import { changePassword } from '../services/users';
import { Socket } from 'socket.io-client';

interface HeaderProps {
  userName: string;
  onLogout: () => void;
  notifications: Notification[];
  isDarkMode: boolean;
  onToggleTheme: () => void;
  socket: Socket | null; // Передаємо socket з App
}

export function Header({ userName, onLogout, notifications: initialNotifications, isDarkMode, onToggleTheme, socket }: HeaderProps) {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'warning': return '⚠️';
      case 'success': return '✅';
      case 'info': return 'ℹ️';
    }
  };

  // Підписка на нові повідомлення через socket
  useEffect(() => {
    if (!socket) return;

    const handleNewNotification = (notification: Notification) => {
      setNotifications(prev => [notification, ...prev]);
    };

    socket.on('newNotification', handleNewNotification);

    return () => {
      socket.off('newNotification', handleNewNotification);
    };
  }, [socket]);

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      alert('Паролі не співпадають!');
      return;
    }

    try {
      setLoading(true);
      await changePassword(oldPassword, newPassword);
      alert('Пароль успішно змінено!');
      setShowPasswordModal(false);
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err: any) {
      console.error('Помилка зміни пароля:', err);
      alert(err.message || 'Не вдалося змінити пароль');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className={`flex items-center justify-between mb-8 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-sm p-4`}>
        {/* Theme Toggle */}
        <button
          onClick={onToggleTheme}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${isDarkMode ? 'bg-gray-700 text-yellow-400 hover:bg-gray-600' : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'}`}
        >
          {isDarkMode ? <><Sun className="w-5 h-5" /><span className={isDarkMode ? 'text-gray-200' : ''}>Світла тема</span></> : <><Moon className="w-5 h-5" /><span>Темна тема</span></>}
        </button>

        <div className="flex items-center gap-4">
          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className={`relative p-2 rounded-lg transition-colors ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
            >
              <Bell className={`w-6 h-6 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`} />
              {notifications.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {notifications.length}
                </span>
              )}
            </button>

            {showNotifications && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowNotifications(false)} />
                <div className={`absolute right-0 mt-2 w-80 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-xl border ${isDarkMode ? 'border-gray-700' : 'border-gray-200'} z-20 max-h-96 overflow-y-auto`}>
                  <div className={`p-4 border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                    <h3 className={isDarkMode ? 'text-gray-100' : 'text-gray-900'}>Повідомлення</h3>
                  </div>
                  {notifications.length === 0 ? (
                    <div className={`p-4 text-center ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Немає нових повідомлень</div>
                  ) : (
                    <div className={`divide-y ${isDarkMode ? 'divide-gray-700' : 'divide-gray-100'}`}>
                      {notifications.map((notification) => (
                        <div key={notification.id} className={`p-4 ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'}`}>
                          <div className="flex items-start gap-3">
                            <span className="text-xl">{getIcon(notification.type)}</span>
                            <div className="flex-1">
                              <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{notification.message}</p>
                              <p className={`text-xs mt-1 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>{new Date(notification.date).toLocaleString('uk-UA')}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          {/* User Profile */}
          <div className="relative">
            <button
              onClick={() => setShowProfile(!showProfile)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-indigo-50 hover:bg-indigo-100'}`}
            >
              <div className="bg-indigo-600 p-2 rounded-full">
                <User className="w-4 h-4 text-white" />
              </div>
              <span className={isDarkMode ? 'text-gray-200' : 'text-indigo-900'}>{userName}</span>
            </button>

            {showProfile && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowProfile(false)} />
                <div className={`absolute right-0 mt-2 w-64 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-xl border ${isDarkMode ? 'border-gray-700' : 'border-gray-200'} z-20`}>
                  <div className={`p-4 border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                    <div className="flex items-center gap-3">
                      <div className="bg-indigo-600 p-3 rounded-full">
                        <User className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className={`font-medium ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>{userName}</div>
                        <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Мій профіль</div>
                      </div>
                    </div>
                  </div>

                  <div className="p-2">
                    <button
                      onClick={() => { setShowProfile(false); setShowPasswordModal(true); }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isDarkMode ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-50 text-gray-700'}`}
                    >
                      <Lock className="w-5 h-5" />
                      <span>Змінити пароль</span>
                    </button>

                    <button
                      onClick={() => { setShowProfile(false); onLogout(); }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isDarkMode ? 'hover:bg-gray-700 text-red-400' : 'hover:bg-red-50 text-red-600'}`}
                    >
                      <LogOut className="w-5 h-5" />
                      <span>Вийти</span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Password Change Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl max-w-md w-full p-6`}>
            <div className="flex items-center justify-between mb-6">
              <h2 className={isDarkMode ? 'text-gray-100' : 'text-gray-900'}>Зміна паролю</h2>
              <button onClick={() => setShowPasswordModal(false)} className={`p-2 rounded-lg transition-colors ${isDarkMode ? 'hover:bg-gray-700 text-gray-400' : 'hover:bg-gray-100 text-gray-500'}`}>✕</button>
            </div>

            <form onSubmit={handlePasswordChange} className="space-y-4">
              <div>
                <label className={`block mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Старий пароль</label>
                <input type="password" value={oldPassword} onChange={e => setOldPassword(e.target.value)}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 ${isDarkMode ? 'bg-gray-700 border-gray-600 text-gray-200' : 'border-gray-300'}`} required />
              </div>

              <div>
                <label className={`block mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Новий пароль</label>
                <input type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 ${isDarkMode ? 'bg-gray-700 border-gray-600 text-gray-200' : 'border-gray-300'}`} required />
              </div>

              <div>
                <label className={`block mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Підтвердити новий пароль</label>
                <input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 ${isDarkMode ? 'bg-gray-700 border-gray-600 text-gray-200' : 'border-gray-300'}`} required />
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowPasswordModal(false)}
                  className={`flex-1 py-3 px-4 border rounded-lg transition-colors ${isDarkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                  Скасувати
                </button>
                <button type="submit" disabled={loading}
                  className={`flex-1 py-3 px-4 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}>
                  {loading ? 'Змінюємо...' : 'Змінити'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
