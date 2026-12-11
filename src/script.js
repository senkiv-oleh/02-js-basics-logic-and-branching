/**
 * Task 2.1: Явне перетворення у булеве значення (boolean).
 * @param {any} value
 * @returns {boolean}
 */
function toBoolean(value) {
  return Boolean(value);

  // TODO: Implement function
}

/**
 * Task 2.2: Перетворення значення у число. Якщо результат NaN або не число, повернути 0.
 * @param {any} value
 * @returns {number}
 */
function toNumberOrZero(value) {
  const num = Number(value);
  return Number.isNaN(num) ? 0 : num;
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
 * Task 2.5: Визначити категорію числа.
 * @param {any} num
 * @returns {string}
 */
function checkNumberCategory(num) {
  if (typeof num !== 'number' || Number.isNaN(num)) {
    return 'invalid';
  }
  if (num === 0) {
    return 'zero';
  }
  if (num < 0) {
    return 'negative';
  }
  return num % 2 === 0 ? 'positive_even' : 'positive_odd';
}

/**
 * Task 2.6: Повернути назву дня тижня за його номером (1 -> "Monday", ..., 7 -> "Sunday").
 * @param {number} day
 * @returns {string}
 */
function getDayName(day) {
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
 * @param {number} year
 * @returns {boolean}
 */
function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

/**
 * Task 2.8: Оцінювання успішності за результатом (score від 0 до 100).
 * @param {number} score
 * @returns {string}
 */
function getGrade(score) {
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
 * Task 2.9: Обчислити підсумкову ціну зі знижкою.
 * @param {boolean} isVIP
 * @param {number} totalAmount
 * @returns {number}
 */
function calculateDiscount(isVIP, totalAmount) {
  if (isVIP) {
    const discountRate = totalAmount >= 100 ? 0.2 : 0.1;
    return totalAmount * (1 - discountRate);
  }
  if (totalAmount >= 200) {
    return totalAmount * 0.9;
  }
  return totalAmount;
}

/**
 * Task 2.10: Повернути команду для світлофора за кольором (незалежно від регістру).
 * @param {string} color
 * @returns {string}
 */
function getTrafficSignal(color) {
  if (typeof color !== 'string') {
    return 'UNKNOWN';
  }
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
 * Task 2.11: Перевірити допуск до перегляду фільму.
 * @param {number} age
 * @param {boolean} hasParent
 * @param {boolean} isRestricted
 * @returns {boolean}
 */
function canAccessMovie(age, hasParent, isRestricted) {
  if (!isRestricted) {
    return true;
  }
  return age >= 18 || (age >= 13 && Boolean(hasParent));
}

/**
 * Task 2.12: Повернути пору року за номером місяця (1-12).
 * @param {number} month
 * @returns {string}
 */
function getSeason(month) {
  if (typeof month !== 'number' || Number.isNaN(month)) {
    return 'Invalid month';
  }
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
 * Task 2.13: Простий калькулятор для операцій "+", "-", "*", "/".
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
      return b === 0 ? 'Error: Division by zero' : a / b;
    default:
      return 'Error: Invalid operation';
  }
}

/**
 * Task 2.14: Форматування ціни з валютою.
 * @param {number} price
 * @param {string} [currency]
 * @returns {string}
 */
function formatPrice(price, currency) {
  if (typeof price !== 'number' || Number.isNaN(price) || price < 0) {
    return 'Invalid price';
  }
  const symbol = currency || '$';
  return `${symbol}${price}`;
}

/**
 * Task 2.15: Перевірка порівняння двох значень.
 * @param {any} a
 * @param {any} b
 * @returns {string}
 */
function checkEqualityType(a, b) {
  if (a === b) {
    return 'strict';
  }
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