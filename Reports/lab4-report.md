# Звіт з лабораторної роботи 4

## Тема роботи: Реалізація React проєкту

Здобувач освіти: Максімик Оля
Група: ІПЗ-42
Рівень складності: 3

## Реалізований функціонал

У результаті виконання лабораторної роботи було повністю реалізовано завдання рівнів 1, 2 та 3, що забезпечило створення масштабованого, структурованого та сучасного frontend-застосунку з використанням актуального стеку технологій.

Рівень 1. Базова конфігурація проєкту

У межах першого рівня було виконано повну початкову конфігурацію проєкту:
Створено React-проєкт з використанням Vite та TypeScript, що забезпечує високу швидкість збірки та типобезпеку коду.
Налаштовано Tailwind CSS для стилізації компонентів із підтримкою utility-first підходу.
Реалізовано React Router для маршрутизації застосунку.
Інтегровано Axios для виконання HTTP-запитів до backend API.
Створено базову структуру папок 
Реалізовано responsive layout з використанням Tailwind utilities для коректного відображення на різних пристроях.

Рівень 2. Базові компоненти та навігація

У межах другого рівня було реалізовано систему повторно використовуваних UI-компонентів та навігацію застосунку:
Створено набір універсальних UI-компонентів:

Button

Input

Card

Розроблено компонент Header з навігаційним меню.
Реалізовано компонент Footer з базовою контактною інформацією.
Створено Layout-компонент, який забезпечує єдину структуру сторінок.
Налаштовано routing для основних сторінок
Впроваджено єдину систему кольорів та типографіки через tailwind.config.js.
Реалізовано компонент Loading для індикації стану завантаження даних.

Рівень 3. Розширена архітектура

У межах третього рівня було реалізовано додаткові архітектурні рішення для підвищення надійності та масштабованості застосунку:
Налаштовано environment variables для різних режимів роботи (development / production).
Створено кастомні TypeScript-типи для API-запитів і відповідей.
Реалізовано Axios interceptors для:
автоматичної обробки помилок,
додавання заголовків,
централізованої обробки відповідей.
Впроваджено Error Boundary для безпечної обробки помилок React-компонентів.
Налаштовано абсолютні імпорти через tsconfig.json для покращення читабельності коду.
Створено utility-функції для форматування даних (дата, текст, статуси).
Реалізовано темну тему з використанням Tailwind dark mode.

## Ключові фрагменти коду

## Компонент Card
import * as React from "react";
import { cn } from "./utils";

function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card"
      className={cn(
        "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border",
        className,
      )}
      {...props}
    />
  );
}

// CardHeader
function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 pt-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",
        className,
      )}
      {...props}
    />
  );
}

// CardTitle
function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <h4
      data-slot="card-title"
      className={cn("leading-none", className)}
      {...props}
    />
  );
}

// CardDescription
function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <p
      data-slot="card-description"
      className={cn("text-muted-foreground", className)}
      {...props}
    />
  );
}

// CardAction
function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className,
      )}
      {...props}
    />
  );
}

// CardContent
function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-6 [&:last-child]:pb-6", className)}
      {...props}
    />
  );
}

// CardFooter
function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn("flex items-center px-6 pb-6 [.border-t]:pt-6", className)}
      {...props}
    />
  );
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
};


Що демонструє цей код:

Створення універсального компоненту Card з підкомпонентами (Header, Content, Footer, Title, Description, Action).
Використання TypeScript для типізації props (React.ComponentProps<"div">).
Використання утиліти cn для динамічного об’єднання класів Tailwind.


## Компонент Button
import * as React from "react";
import { Slot } from "@radix-ui/react-slot@1.1.2";
import { cva, type VariantProps } from "class-variance-authority@0.7.1";
import { cn } from "./utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: { /* default, destructive, outline, secondary, ghost, link */ },
      size: { default, sm, lg, icon },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

function Button({ className, variant, size, asChild = false, ...props }: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };


Що демонструє цей код:

Створення універсального кнопкового компонента з підтримкою варіантів (variant) та розмірів (size).

Використання class-variance-authority (cva) для зручного управління Tailwind CSS класами залежно від станів і типів кнопок.

Підтримка рендерингу як іншого елемента через Radix Slot (asChild), що підвищує гнучкість використання.

Інтеграція Tailwind CSS для стилізації hover, focus, disabled та dark mode станів.

## Висновки

У ході виконання лабораторної роботи було повністю реалізовано всі завдання рівнів 1, 2 та 3. Створено сучасний frontend-застосунок із чіткою архітектурою, повторно використовуваними компонентами, підтримкою темної теми, обробкою помилок та зручною навігацією. Отримані навички дозволяють ефективно розробляти масштабовані React-застосунки з використанням TypeScript та Tailwind CSS.

Самооцінка: 5

Обґрунтування: виконано всі вимоги завдання, додержано сучасних практик frontend-розробки, реалізовано повну архітектуру застосунку.