# Звіт з лабораторної роботи 3

## Тема роботи: Real-time функціональність та фіналізація backend

Здобувач освіти: Максімик Ольга Анатоліївна
Група: ІПЗ-42
GitHub репозиторій: [посилання]
Рівень складності: [1-2]

## Реалізований функціонал

У першому рівні реалізовано інтеграцію Socket.io до існуючого Express.js застосунку, 
налаштовано базове WebSocket-з’єднання та створено систему кімнат для групування користувачів. 
Додано оновлення однієї ключової сутності у режимі реального часу, впроваджено початкову систему сповіщень,
виконано оптимізацію найповільніших запитів до бази та проведено деплой бекенду на безкоштовний хостинг.


У другому рівні впроваджено автентифікацію WebSocket-підключень через JWT, створено персоналізовані сповіщення з підтримкою типів і пріоритетів, а також реалізовано 
real-time оновлення для всіх ключових сутностей проєкту. Додано індикатори онлайн-статусу користувачів, механізм автоматичного перепідключення 
після втрати зв’язку та виконано розширену оптимізацію продуктивності за допомогою індексування, eager loading і кешування.

## Ключові фрагменти коду

Ініціалізація Socket.IO на сервері та інтеграція з Express
const http = require("http");
const socketIO = require("socket.io");

const server = http.createServer(app);
const io = socketIO(server, {
  cors: { origin: "*" }
});

Цей фрагмент забезпечує інтеграцію Socket.IO з існуючим Express-застосунком. Сервер HTTP використовується як транспорт для WebSocket-з’єднань,
що дозволяє працювати через HTTPS на Render.

JWT-автентифікація WebSocket підключень
io.use(async (socket, next) => {
  try {
    const token = socket.handshake.auth.token;
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    socket.user = decoded;
    next();
  } catch (err) {
    next(new Error("Authentication error"));
  }
});


Перед встановленням WebSocket-з’єднання Socket.IO виконує перевірку токена.
Це забезпечує захищений канал реального часу й доступ лише для авторизованих користувачів.

Створення персональних кімнат (rooms)
io.on("connection", (socket) => {
  const userRoom = `user_${socket.user.id}`;
  socket.join(userRoom);
});


Реалізація системи персоналізованих сповіщень
socket.on("notifyUser", async (data) => {
  const notification = await prisma.notification.create({
    data: {
      userId: data.userId,
      title: data.title,
      message: data.message,
      type: data.type,
      priority: data.priority
    }
  });

  io.to(`user_${data.userId}`).emit("newNotification", notification);
});


Сповіщення записується в базу даних і відправляється лише потрібному користувачу,
відповідно до кімнати user_{id}. Передбачені поля для пріоритетів і типів.



Real-time оновлення всіх сутностей (доходи/витрати/статистика)
При створенні доходу:
io.to(`user_${userId}`).emit("income:created", createdIncome);

При оновленні витрати:
io.to(`user_${userId}`).emit("expense:updated", updatedExpense);

При оновленні статистики:
io.to(`user_${userId}`).emit("stats:updated", {
  totalIncome,
  totalExpense
});


Усі операції CRUD по фінансових сутностях викликають моментальне оновлення інтерфейсу через Socket.IO. 
Це охоплює вимогу «real-time для всіх сутностей».




Індикатор онлайн-користувачів
const onlineUsers = new Set();

io.on("connection", (socket) => {
  onlineUsers.add(socket.user.id);
  io.emit("users:online", [...onlineUsers]);

  socket.on("disconnect", () => {
    onlineUsers.delete(socket.user.id);
    io.emit("users:online", [...onlineUsers]);
  });
});


Береться ID користувача з токена. Фіксується онлайн-статус, а під час роз'єднання — видаляється. 




Оптимізація запитів у Prisma (індекси + eager loading)
Приклад оптимізованого запиту:
const incomes = await prisma.income.findMany({
  where: { userId },
  include: { categories: true },
  orderBy: { date: "desc" }
});

Індекси в схемі:
@@index([userId])
@@index([date])


Використано індекси у Prisma Schema та eager loading (include), що суттєво зменшує кількість запитів до Render PostgreSQL.


Підключення Socket-клієнта до Render
const socket = io("https://finance-manager-vewo.onrender.com", {
  auth: { token },
  reconnectionAttempts: 5,
  reconnectionDelay: 2000
});


Підключення відбувається до продакшн-серверу на Render. Реалізовано reconnection-логіку відповідно до вимог.



## Скріншоти

![](photo_1.jpg)
![](photo_2.jpg)
![](photo_3.jpg)
![](photo_4.jpg)
![](photo_5.jpg)








## Висновки

Самооцінка: [ваша оцінка роботи, 5-5]

Обгрунтування: усі вимоги першого та другого рівнів реалізовані повністю, включно з інтеграцією Socket.io, системою реального часу, 
персоналізованими сповіщеннями, автентифікацією через JWT, оптимізацією запитів та деплоєм на хостинг.
