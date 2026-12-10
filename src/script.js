/**
 * Task 2.1: Явне перетворення у булеве значення (boolean).
 * @param {any} value
 * @returns {boolean}
 */
function toBoolean(value) {
  return Boolean(value);
}

/**
 * Task 2.2: Перетворення значення у число. Якщо результат NaN або не число, повернути 0.
 * @param {any} value
 * @returns {number}
 */
function toNumberOrZero(value) {
  const result = Number(value);
  // Якщо перетворення дало NaN (наприклад, "abc" або undefined) — повертаємо 0
  if (Number.isNaN(result)) {
    return 0;
  }
  return result;
}

/**
 * Task 2.3: Перевірити, чи є значення хибним (falsy) в JavaScript.
 * @param {any} value
 * @returns {boolean}
 */
function isFalsy(value) {
  // Оператор ! перетворює значення на boolean і змінює його на протилежне
  return !value;
}

/**
 * Task 2.4: Повернути value, якщо воно не є null і не є undefined, інакше повернути defaultValue.
 * (Використовуйте оператор nullish coalescing `??`).
 * @param {any} value
 * @param {any} defaultValue
 * @returns {any}
 */
function getFallback(value, defaultValue) {
  // ?? підставляє defaultValue лише для null та undefined (0, '' і false залишаються)
  return value ?? defaultValue;
}

/**
 * Task 2.5: Визначити категорію числа:
 * - "positive_even" — додатне і парне
 * - "positive_odd"  — додатне і непарне
 * - "negative"      — від'ємне
 * - "zero"          — дорівнює 0
 * - "invalid"       — якщо передано не число або NaN
 * @param {any} num
 * @returns {string}
 */
function checkNumberCategory(num) {
  // Спочатку відсіюємо все, що не є коректним числом
  if (typeof num !== 'number' || Number.isNaN(num)) {
    return 'invalid';
  }
  if (num === 0) {
    return 'zero';
  }
  if (num < 0) {
    return 'negative';
  }
  // Число додатне: перевіряємо парність за остачею від ділення на 2
  if (num % 2 === 0) {
    return 'positive_even';
  }
  return 'positive_odd';
}

/**
 * Task 2.6: Повернути назву дня тижня за його номером (1 -> "Monday", ..., 7 -> "Sunday").
 * Для всіх інших значень повернути "Invalid day".
 * (Використовуйте оператор switch).
 * @param {number} day
 * @returns {string}
 */
function getDayName(day) {
  // switch порівнює значення строго (===), тому рядок "1" потрапить у default
  switch (day) {
    case 1:
      return 'Monday';
    case 2:
      return 'Tuesday';
    case 3:
      return 'Wednesday';
    case 4:
      return 'Thursday';
    case 5:
      return 'Friday';
    case 6:
      return 'Saturday';
    case 7:
      return 'Sunday';
    default:
      return 'Invalid day';
  }
}

/**
 * Task 2.7: Перевірити, чи є рік високосним.
 * Рік є високосним, якщо він ділиться на 4 і не ділиться на 100, АБО ділиться на 400.
 * @param {number} year
 * @returns {boolean}
 */
function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

/**
 * Task 2.8: Оцінювання успішності за результатом (score від 0 до 100):
 * - 90-100: "A"
 * - 80-89:  "B"
 * - 70-79:  "C"
 * - 60-69:  "D"
 * - 0-59:   "F"
 * - Якщо score поза межами 0-100 або не є числом: "Invalid score"
 * @param {number} score
 * @returns {string}
 */
function getGrade(score) {
  // Некоректне значення: не число, NaN або поза межами 0-100
  if (typeof score !== 'number' || Number.isNaN(score) || score < 0 || score > 100) {
    return 'Invalid score';
  }
  if (score >= 90) {
    return 'A';
  }
  if (score >= 80) {
    return 'B';
  }
  if (score >= 70) {
    return 'C';
  }
  if (score >= 60) {
    return 'D';
  }
  return 'F';
}

/**
 * Task 2.9: Обчислити підсумкову ціну зі знижкою:
 * - VIP покупці (isVIP === true): знижка 20% при покупці від 100$, інакше 10%.
 * - Звичайні покупці: знижка 10% при покупці від 200$, інакше знижки немає (0%).
 * @param {boolean} isVIP
 * @param {number} totalAmount
 * @returns {number}
 */
function calculateDiscount(isVIP, totalAmount) {
  let discountPercent;

  if (isVIP === true) {
    // VIP: 20% від 100$, інакше 10%
    discountPercent = totalAmount >= 100 ? 20 : 10;
  } else {
    // Звичайний покупець: 10% від 200$, інакше без знижки
    discountPercent = totalAmount >= 200 ? 10 : 0;
  }

  // Рахуємо в цілих відсотках, щоб уникнути похибок дробових чисел
  return (totalAmount * (100 - discountPercent)) / 100;
}

/**
 * Task 2.10: Повернути команду для світлофора за кольором (незалежно від регістру):
 * - "red"    -> "STOP"
 * - "yellow" -> "READY"
 * - "green"  -> "GO"
 * - будь-який інший колір чи тип -> "UNKNOWN"
 * @param {string} color
 * @returns {string}
 */
function getTrafficSignal(color) {
  // Не рядок (число, null тощо) — невідомий сигнал
  if (typeof color !== 'string') {
    return 'UNKNOWN';
  }

  // toLowerCase() робить порівняння незалежним від регістру
  switch (color.toLowerCase()) {
    case 'red':
      return 'STOP';
    case 'yellow':
      return 'READY';
    case 'green':
      return 'GO';
    default:
      return 'UNKNOWN';
  }
}

/**
 * Task 2.11: Перевірити допуск до перегляду фільму:
 * - Якщо фільм НЕ має обмеження (isRestricted === false) -> true
 * - Якщо фільм обмежений: допуск є, якщо age >= 18 АБО (age >= 13 І hasParent === true)
 * @param {number} age
 * @param {boolean} hasParent
 * @param {boolean} isRestricted
 * @returns {boolean}
 */
function canAccessMovie(age, hasParent, isRestricted) {
  // Фільм без обмежень доступний усім
  if (!isRestricted) {
    return true;
  }
  // Обмежений фільм: від 18 років або від 13 років у супроводі батьків
  return age >= 18 || (age >= 13 && hasParent === true);
}

/**
 * Task 2.12: Повернути пору року за номером місяця (1-12):
 * - 12, 1, 2:   "Winter"
 * - 3, 4, 5:    "Spring"
 * - 6, 7, 8:    "Summer"
 * - 9, 10, 11:  "Autumn"
 * - Інше значення: "Invalid month"
 * @param {number} month
 * @returns {string}
 */
function getSeason(month) {
  switch (month) {
    case 12:
    case 1:
    case 2:
      return 'Winter';
    case 3:
    case 4:
    case 5:
      return 'Spring';
    case 6:
    case 7:
    case 8:
      return 'Summer';
    case 9:
    case 10:
    case 11:
      return 'Autumn';
    default:
      return 'Invalid month';
  }
}

/**
 * Task 2.13: Простий калькулятор для операцій "+", "-", "*", "/":
 * - Якщо операція "/" і b === 0 -> повернути "Error: Division by zero"
 * - Якщо операція невідома -> повернути "Error: Invalid operation"
 * @param {number} a
 * @param {number} b
 * @param {string} operation
 * @returns {number|string}
 */
function simpleCalculator(a, b, operation) {
  switch (operation) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case '*':
      return a * b;
    case '/':
      // На нуль ділити не можна
      if (b === 0) {
        return 'Error: Division by zero';
      }
      return a / b;
    default:
      return 'Error: Invalid operation';
  }
}

/**
 * Task 2.14: Форматування ціни з валютою:
 * - Якщо price некоректне (NaN, null, undefined, typeof !== 'number' або price < 0), повернути "Invalid price"
 * - currency за замовчуванням "$" (якщо не передано або порожній рядок)
 * - Приклад: (100, "€") -> "€100", (50) -> "$50"
 * @param {number} price
 * @param {string} [currency]
 * @returns {string}
 */
function formatPrice(price, currency) {
  // Некоректна ціна: не число, NaN або від'ємне значення
  if (typeof price !== 'number' || Number.isNaN(price) || price < 0) {
    return 'Invalid price';
  }

  // Порожній рядок або відсутня валюта -> "$" за замовчуванням
  const symbol = currency || '$';
  return `${symbol}${price}`;
}

/**
 * Task 2.15: Перевірка порівняння двох значень:
 * - "strict" — якщо значення строго рівні (a === b)
 * - "loose" — якщо значення нестрого рівні (a == b), але НЕ строго рівні
 * - "none" — якщо значення не рівні
 * @param {any} a
 * @param {any} b
 * @returns {string}
 */
function checkEqualityType(a, b) {
  if (a === b) {
    return 'strict';
  }
  // Тут навмисно використано нестроге порівняння ==, щоб відрізнити "loose" від "none"
  if (a == b) {
    return 'loose';
  }
  return 'none';
}

module.exports = {
  toBoolean,
  toNumberOrZero,
  isFalsy,
  getFallback,
  checkNumberCategory,
  getDayName,
  isLeapYear,
  getGrade,
  calculateDiscount,
  getTrafficSignal,
  canAccessMovie,
  getSeason,
  simpleCalculator,
  formatPrice,
  checkEqualityType
};
