# Звіт з лабораторної роботи 2

## Тема роботи: Аутентифікація, авторизація та розширений функціонал

Здобувач освіти: Максімик Ольга Анатоліївна
Група: ІПЗ-42
GitHub репозиторій: [посилання]
Рівень складності: [3]

## Реалізований функціонал

Рівень 1 

Реалізовано реєстрацію користувачів із перевіркою правильності введених даних (валідацією).
Впроваджено безпечне зберігання паролів за допомогою bcrypt.
Створено JWT-аутентифікацію — видачу та перевірку токенів доступу.
Розроблено middleware для перевірки автентифікації, що перевіряє валідність токену користувача.
Реалізовано систему ролей (звичайний користувач і адміністратор).
Додано middleware авторизації, який обмежує доступ до певних маршрутів лише адміністраторам.
Створено пагінацію для відображення великих списків даних частинами.
Додано базову документацію API за допомогою Swagger (опис усіх основних endpoint’ів).

Рівень 2

Реалізовано файловий сервіс для завантаження, перегляду та зберігання файлів.
Додано валідацію типів і розмірів файлів (підтримуються лише зображення до певного розміру).
Реалізовано пошук по сутностях (користувачах, файлах тощо).
Додано фільтрацію результатів за різними критеріями (наприклад, дата створення, роль користувача).
Реалізовано оновлення та видалення завантажених файлів.
Створено endpoint для зміни паролю користувача з перевіркою старого паролю.
Додано систему refresh токенів для оновлення JWT без повторного входу.
Написано базові тести для endpoint’ів аутентифікації за допомогою Jest.

Рівень 3

Реалізовано систему відновлення паролю через email:
Користувач надсилає запит на скидання паролю.
Система генерує reset token і надсилає його на електронну пошту.
Користувач може встановити новий пароль за цим токеном.
Додано валідацію токену при відновленні паролю та захист від використання прострочених токенів.

## Ключові фрагменти коду


 Реалізація Middleware Аутентифікації та Авторизації (src/middleware/auth.js)

Демонстрація захисту маршрутів та перевірки ролей.

// Middleware для перевірки автентифікації (Рівень 1)
exports.authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.status(401).json({ error: "Access denied. No token provided." });

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) return res.status(403).json({ error: "Invalid or expired token." });
        req.user = user; 
        next();
    });
};

// Middleware для перевірки ролей (Рівень 1)
exports.authorizeRoles = (roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ error: "Access forbidden. Insufficient privileges." });
        }
        next();
    };
};






Демонстрація контролера, який генерує токен, зберігає його та надсилає email.


exports.requestPasswordReset = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
             
             return res.json({ message: "Password reset request processed." });
        }
        
       
        const resetToken = jwt.sign({ id: user.id }, process.env.JWT_RESET_SECRET, { expiresIn: '1h' });

       
        await prisma.passwordResetToken.upsert({
            where: { userId: user.id },
            update: { token: resetToken, expiresAt: new Date(Date.now() + 3600000) },
            create: { token: resetToken, userId: user.id, expiresAt: new Date(Date.now() + 3600000) },
        });

       
        // ... (код відправки листа з токеном)
        
        res.json({ message: "Password reset token sent via email." });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

## Скріншоти

![](user_logout.jpg)
![](user_update.jpg)
![](user_login.jpg)
![](user_change_passport.jpg)
![](user_refresh_token.jpg)
![](user_change_passport.jpg)
![](get_users1.jpg)
![](get_users2.jpg)
![](passport_reset.jpg)
![](post_files.jpg)
![](reset_token.jpg)
## Висновки

Самооцінка: [ваша оцінка роботи, 5]

Обгрунтування: проєкт структуровано відповідно до вимог, перевірено коректність роботи запитів.
