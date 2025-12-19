# Звіт з лабораторної роботи 6

## Тема роботи: Реалізація розширених можливостей та деплой frontend

Здобувач освіти: Максімик Оля
Група: ІПЗ-42

## Реалізований функціонал

# Рівень 1. Real-time функціональність та базові компоненти

Встановлено та налаштовано Socket.io-client для зв’язку з backend.
Виконано real-time оновлення списків даних.
Створено компоненти для онлайн статусу користувачів.

# Рівень 2. Розширені інтерактивні елементи

Створено компоненти для графіків та діаграм.
Додано infinite scroll для великих списків даних.
Створено календар з можливістю вибору дат.
Реалізовано богатий текстовий редактор.
Додано анімації переходів між сторінками та компонентами.



## Ключові фрагменти коду


## Календар та графіки
import { Calendar } from 'react-calendar';
import { Chart } from 'react-chartjs-2';

function Dashboard({ data }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Calendar />
      <Chart type="line" data={data} />
    </div>
  );
}

икористовує react-day-picker для відображення календаря.
Підтримує range selection (вибір діапазону дат).
Адаптований під темну і світлу теми через utility-класи Tailwind.
Навігація між місяцями з кастомними кнопками, що використовують buttonVariants.
Підтримує кастомізацію класів та стилів через проп classNames.
Забезпечує responsive layout для мобільних та десктопних пристроїв.


# Progress

Використовує Radix UI ProgressPrimitive для прогрес-бару.
Підтримує кастомні стилі через cn та Tailwind CSS.
Динамічне оновлення значення через проп value.
Анімований індикатор за допомогою CSS transform і transition-all.
Цей компонент — корисний для індикаторів стану завантаження

"use client";

import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress@1.1.2";

import { cn } from "./utils";

function Progress({
  className,
  value,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root>) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      className={cn(
        "bg-primary/20 relative h-2 w-full overflow-hidden rounded-full",
        className,
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className="bg-primary h-full w-full flex-1 transition-all"
        style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
      />
    </ProgressPrimitive.Root>
  );
}

export { Progress };


## Скріншоти


## Висновки

Лабораторна робота реалізує функціональний frontend з real-time, інтерактивними компонентами, анімаціями та responsive дизайном.

Рівень виконання: 
Самооцінка: 