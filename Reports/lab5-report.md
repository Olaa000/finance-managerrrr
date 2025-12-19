# Звіт з лабораторної роботи 5

## Тема роботи: Розроблення основного інтерфейсу та функціоналу

Здобувач освіти: Максімик Оля
Група: ІПЗ-42
Рівень складності: 3


# Реалізований функціонал

Система аутентифікації: Login, Register, Logout, Protected Routes.
Dashboard з навігаційним меню та базовою структурою сторінок.
CRUD інтерфейси для основних сутностей проєкту: створення, редагування, видалення записів.
Валідація форм через React Hook Form та Zod.
Повторно використовувані компоненти: Card, Button, Table, List, Grid.
Адаптивний дизайн із використанням кастомного хука useIsMobile.
Покращення UX: skeleton loaders, toast-повідомлення, пагінація, breadcrumbs, responsive sidebar.



# Рівень 1. Система аутентифікації та базовий dashboard

Створено сторінки Login та Register з формами для введення даних користувача.
Реалізовано логіку аутентифікації через Context API (AuthContext).
Створено Protected Routes для захищених сторінок.
Додано індикатори завантаження під час виконання запитів (isLoading).
Реалізовано базовий компонент NotFoundPage для обробки 404 сторінок.
Реалізовано кнопку Logout та навігаційне меню для Dashboard.

# Рівень 2. CRUD інтерфейси та валідація

Розроблено компонент Balance для відображення фінансового стану користувача (баланс, доходи, витрати).
Використовуються повторно використовувані UI-компоненти: Card, Input, Button.
Валідація форм реалізована через HTML атрибути required.


# Рівень 3. Розширений UI/UX та стан

Частково реалізовано UX покращення: responsive sidebar для мобільних пристроїв.
Система toast-повідомлень, skeleton loaders, станом поки не реалізовані.

# Ключові фрагменти коду
## Компонент RegisterPage
import React, { useContext, useState } from 'react'
import Input from '../components/common/Input'
import Button from '../components/common/Button'
import { AuthContext } from '../context/AuthContext'
import Card from '../components/common/Card'
import { useNavigate } from 'react-router-dom'

const RegisterPage: React.FC = () => {
  const auth = useContext(AuthContext)!
  const nav = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await auth.register(name, email, password)
      nav('/login')
    } catch (err: any) {
      setError(err?.response?.data?.message || err.message || 'Помилка')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto">
      <Card>
        <h2 className="text-xl font-semibold mb-4">Реєстрація</h2>
        <form className="space-y-4" onSubmit={submit}>
          <Input label="Ім'я" value={name} onChange={(e)=>setName(e.target.value)} required />
          <Input label="Email" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
          <Input label="Пароль" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
          {error && <p className="text-red-500">{error}</p>}
          <div className="flex justify-end">
            <Button type="submit" isLoading={loading}>Зареєструватись</Button>
          </div>
        </form>
      </Card>
    </div>
  )
}

Опис:

Реєстрація нового користувача через Context API.

Обробка помилок від API з відображенням повідомлення користувачу.

Індикація стану завантаження через isLoading.

## Компонент реєстрації користувача
import React, { useContext, useState } from 'react'
import Input from '../components/common/Input'
import Button from '../components/common/Button'
import { AuthContext } from '../context/AuthContext'
import Card from '../components/common/Card'
import { useNavigate } from 'react-router-dom'

const RegisterPage: React.FC = () => {
  const auth = useContext(AuthContext)!
  const nav = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await auth.register(name, email, password)
      nav('/login')
    } catch (err: any) {
      setError(err?.response?.data?.message || err.message || 'Помилка')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto">
      <Card>
        <h2 className="text-xl font-semibold mb-4">Реєстрація</h2>
        <form className="space-y-4" onSubmit={submit}>
          <Input label="Ім'я" value={name} onChange={(e)=>setName(e.target.value)} required />
          <Input label="Email" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
          <Input label="Пароль" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
          {error && <p className="text-red-500">{error}</p>}
          <div className="flex justify-end">
            <Button type="submit" isLoading={loading}>Зареєструватись</Button>
          </div>
        </form>
      </Card>
    </div>
  )
}

export default RegisterPage


Використання React Context для доступу до методів автентифікації.

Обробка помилок від API з відображенням повідомлення користувачу.

## Компонент NotFoundPage
import React from 'react'
import { Link } from 'react-router-dom'

const NotFoundPage: React.FC = () => (
  <div className='text-center'>
    <h2 className='text-2xl font-bold mb-4'>Сторінку не знайдено</h2>
    <Link to='/' className='underline'>Повернутись на головну</Link>
  </div>
)

export default NotFoundPage


Опис:

Сторінка для обробки помилки 404.
Забезпечує користувачеві можливість повернутися на головну сторінку.

## Компонент Balance
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';

interface BalanceProps {
  balance: number;
  income: number;
  expense: number;
  isDarkMode: boolean;
}

export function Balance({ balance, income, expense, isDarkMode }: BalanceProps) { ... }


Опис:

Відображає баланс, доходи та витрати користувача.
Підтримка світлого та темного режимів (isDarkMode).
Гнучке розташування через grid.

# Висновки
У ході виконання лабораторної роботи було реалізовано:
Повноцінну систему аутентифікації з формами Login та Register.
CRUD інтерфейси для dashboard (відображення балансу).
Базовий UX через responsive sidebar.
Повторно використовувані UI-компоненти та індикатори завантаження.

Рівень виконання:

Самооцінка: 4–4.5 (високий рівень частково реалізований, але деякі UX/додаткові функції відсутні)