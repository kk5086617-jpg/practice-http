// Получаем ссылку на DOM-элемент, в который будем выводить результат
const resultDiv = document.getElementById("result");

/*
 Функция для получения и отображения всех постов
 (JSONPlaceholder отдаёт 100 постов, показываем только первые 10)
 */
async function getAllPosts() {
    // Показываем сообщение о загрузке
    resultDiv.innerHTML =
        '<p class="text-center text-gray-500 animate-pulse">Загрузка постов...</p>';

    try {
        // Выполняем GET-запрос к API
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");

        // Если статус ответа не OK (2xx), выбрасываем ошибку
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        // Извлекаем данные из ответа в формате JSON
        const posts = await res.json();

        // Формируем заголовок с количеством полученных постов
        let html = `<h3 class="text-xl font-bold mb-4">Получено ${posts.length} постов (показываем первые 10)</h3>`;

        // Проходим по первым 10 постам и добавляем их в HTML
        posts.slice(0, 10).forEach((post) => {
            html += `
                <div class="mb-6 p-5 border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700/30">
                    <h4 class="text-lg font-semibold mb-2">${post.title}</h4>
                    <p class="text-gray-700 dark:text-gray-300">${post.body}</p>
                    <div class="mt-3 text-sm text-gray-500 dark:text-gray-400">
                        UserId: ${post.userId} • postId: ${post.id}
                    </div>
                </div>
            `;
        });

        // Вставляем готовый HTML в элемент resultDiv
        resultDiv.innerHTML = html;
    } catch (err) {
        // В случае ошибки показываем сообщение и логируем ошибку в консоль
        resultDiv.innerHTML = `
            <p class="text-red-600 font-medium">Ошибка: ${err.message}</p>
            <p class="text-sm text-gray-500 mt-2">Проверьте консоль (F12) для деталей</p>
        `;
        console.error(err);
    }
}

/*
  Функция для получения и отображения одного поста с ID = 5
 */
async function getPost5() {
    // Индикатор загрузки
    resultDiv.innerHTML = `
        <p class="text-center text-gray-500 animate-pulse">Загрузка поста №5...</p>`;

    try {
        // GET-запрос к конкретному посту (id=5)
        const res = await fetch("https://jsonplaceholder.typicode.com/posts/5");

        // Проверка успешности ответа
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        // Парсинг JSON с данными одного поста
        const post = await res.json();

        // Отображаем полученный пост
        resultDiv.innerHTML = `
            <h3 class="text-xl font-bold mb-4">№5</h3>
            <div class="p-5 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700/30">
                <h4 class="text-lg font-semibold mb-2">${post.title}</h4>
                <p class="text-gray-700 dark:text-gray-300">${post.body}</p>
                <div class="mt-3 text-sm text-gray-500 dark:text-gray-400">
                    userID: ${post.userId} • postID: ${post.id}
                </div>
            </div>
        `;

    } catch (err) {
        // Обработка ошибок
        resultDiv.innerHTML = `<p class="text-red-600 font-medium">Ошибка: ${err.message}</p>`;
        console.error(err);
    }
}

/*
  Функция для отправки нового поста методом POST
  (JSONPlaceholder имитирует создание, но реально запись не сохраняет)
 */
async function createPost() {
    // Получаем значения полей ввода
    const titleEl = document.getElementById("title");
    const bodyEl = document.getElementById("body");

    // Если поля пустые, подставляем тестовые значения
    const title = titleEl.value.trim() || "Тестовый заголовок";
    const body = bodyEl.value.trim() || "Тестовый текст поста";

    // Показываем сообщение об отправке
    resultDiv.innerHTML =
        `<p class="text-center text-gray-500 animate-pulse">Отправка POST-запроса...</p>`;

    try {
        // Выполняем POST-запрос с заголовками и телом (JSON)
        const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, body, userId: 777 })
        });

        // Получаем ответ от сервера (обычно это созданный объект с присвоенным id)
        const data = await res.json();

        // Отображаем результат (сервер всегда возвращает статус 201 и объект с id = 101)
        resultDiv.innerHTML = `
            <h3 class="text-xl font-bold mb-4 text-green-600">POST-запрос успешен!</h3>
            <div class="p-5 border border-green-200 dark:border-green-800 rounded-lg bg-green-50 dark:bg-green-900/20">
                <p><strong>Статус:</strong> ${res.status} ${res.ok ? "" : "</p>"}
                <p><strong>Новый id (симуляция):</strong> ${data.id}</p>
                <p><strong>Заголовок:</strong> ${data.title}</p>
                <p class="mt-3 text-sm text-gray-500">Текст: ${data.body.substring(0, 120)}</p>
            </div>
        `;
    } catch (err) {
        // Обработка ошибок сети или других проблем
        resultDiv.innerHTML = `
            <p class="text-red-600 font-medium">Ошибка при создании поста: ${err.message}</p>`;
        console.error(err);
    }
}