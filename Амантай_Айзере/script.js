let btn;
let value;
let element;

//1
function showMessage() {
    console.log("Сообщение отправлено!");
}

btn = document.getElementById("btnMessage");
btn.addEventListener("click", showMessage);

//2
function multiplyByTwo(value) {
    console.log("Результат:", value * 2);
}

element = document.getElementById("btnMultiply");
element.addEventListener("click", function () {
    value = Number(prompt("Введите число для умножения на 2"));
    multiplyByTwo(value);
});

//3
function changeTextColor() {
    document.getElementById("text").style.color = "red";
}

btn = document.getElementById("btnColor");
btn.addEventListener("click", changeTextColor);





/* ============================================================
   Peer Review #1 (Student A)

   Strong points:
   - Код логично разделён на три задания, легко читать.
   - Используются обработчики событий через addEventListener.
   - Функции имеют понятные названия и выполняют одну задачу.

   Issues:
   - Переменные btn, value, element объявлены глобально, это может вызвать путаницу.
   - Переменная btn переиспользуется для разных кнопок.

   Suggestions:
   - Использовать отдельные переменные для каждой кнопки.
   - Объявлять переменные ближе к месту использования.

   Score (1–5):
   - 4
============================================================ */


/* ============================================================
   Peer Review #2 (Student B)

   Strong points:
   - Пример хорошо показывает работу с prompt и обработку числового ввода.
   - Изменение CSS свойства через style сделано правильно.

   Issues:
   - Нет проверки, что пользователь ввёл число, а не текст.
   - Не обработан случай Cancel в prompt.

   Suggestions:
   - Добавить проверку isNaN(value).
   - Добавить условие на null перед вычислениями.

   Score (1–5):
   - 4
============================================================ */


/* ============================================================
   Peer Review #3 (Student C)

   Strong points:
   - Хороший пример для начинающих: события, ввод данных, изменение DOM.
   - Использование console.log удобно для тестирования.

   Issues:
   - Нет проверки существования элементов по ID (если кнопки нет, будет ошибка).
   - Цвет задан напрямую строкой, можно сделать более универсально.

   Suggestions:
   - Проверять результат getElementById перед addEventListener.
   - Можно добавить переключение цвета вместо фиксированного значения.

   Score (1–5):
   - 5
============================================================ */
