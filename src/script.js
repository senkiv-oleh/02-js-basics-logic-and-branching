/**
 * Task 2.1: Явне перетворення у булеве значення (boolean).
 * @param {any} value
 * @returns {boolean}
 */
function toBoolean(value) {
  return Boolean(value)
}

/**
 * Task 2.2: Перетворення значення у число. Якщо результат NaN або не число, повернути 0.
 * @param {any} value
 * @returns {number}
 */
function toNumberOrZero(value) {
  const num = Number(value);

  if (Number.isNaN(num)) {
    return 0;
  }

  return num;
}


/**
 * Task 2.3: Перевірити, чи є значення хибним (falsy) в JavaScript.
 * @param {any} value
 * @returns {boolean}
 */
function isFalsy(value) {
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
  return typeof num === 'number' && !Number.isNaN(num)
    ? num > 0
      ? num % 2 === 0
        ? 'positive_even'
        : 'positive_odd'
      : num < 0
        ? 'negative'
        : 'zero'
    : 'invalid';
}

/**
 * Task 2.6: Повернути назву дня тижня за його номером (1 -> "Monday", ..., 7 -> "Sunday").
 * Для всіх інших значень повернути "Invalid day".
 * (Використовуйте оператор switch).
 * @param {number} day
 * @returns {string}
 */
function getDayName(day) {
  switch (day) {
    case 1: return 'Monday';
    case 2: return 'Tuesday';
    case 3: return 'Wednesday';
    case 4: return 'Thursday';
    case 5: return 'Friday';
    case 6: return 'Saturday';
    case 7: return 'Sunday';
    default: return 'Invalid day'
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
  return typeof score === 'number' && score >= 0 && score <= 100
    ? score >= 90
      ? 'A'
      : score >= 80
        ? 'B'
        : score >= 70
          ? 'C'
          : score >= 60
            ? 'D'
            : 'F'
    : 'Invalid score';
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
  return isVIP
    ? totalAmount >= 100
      ? totalAmount * 0.8
      : totalAmount * 0.9
    : totalAmount >= 200
      ? totalAmount * 0.9
      : totalAmount;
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
  return typeof color === 'string'
    ? color.toLowerCase() === 'red'
      ? 'STOP'
      : color.toLowerCase() === 'yellow'
        ? 'READY'
        : color.toLowerCase() === 'green'
          ? 'GO'
          : 'UNKNOWN'
    : 'UNKNOWN';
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
  return !isRestricted || (age >= 18) || (age >= 13 && hasParent);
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
      return "Winter";
    case 3:
    case 4:
    case 5:
      return "Spring";
    case 6:
    case 7:
    case 8:
      return "Summer";
    case 9:
    case 10:
    case 11:
      return "Autumn";
    default:
      return "Invalid month";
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
  return operation === "+"
    ? a + b
    : operation === "-"
      ? a - b
      : operation === "*"
        ? a * b
        : operation === "/"
          ? b === 0
            ? "Error: Division by zero"
            : a / b
          : "Error: Invalid operation";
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
  return typeof price === 'number' && !Number.isNaN(price) && price >= 0
    ? `${currency || '$'}${price}`
    : 'Invalid price';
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
  return a === b
    ? 'strict'
    : a == b
      ? 'loose'
      : 'none';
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