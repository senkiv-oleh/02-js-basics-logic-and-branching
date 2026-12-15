/**
 * Task 2.1: Convert any value to its JavaScript Boolean equivalent.
 * @param {*} value
 * @returns {boolean}
 */
function toBoolean(value) {
  return Boolean(value);
}

/**
 * Task 2.2: Convert a value to a number, returning 0 for invalid numeric results.
 * @param {*} value
 * @returns {number}
 */
function toNumberOrZero(value) {
  try {
    const number = Number(value);
    return Number.isNaN(number) ? 0 : number;
  } catch {
    return 0;
  }
}

/**
 * Task 2.3: Check whether a value is falsy in JavaScript.
 * @param {*} value
 * @returns {boolean}
 */
function isFalsy(value) {
  return !value;
}

/**
 * Task 2.4: Return a fallback only for null or undefined.
 * @param {*} value
 * @param {*} defaultValue
 * @returns {*}
 */
function getFallback(value, defaultValue) {
  return value ?? defaultValue;
}

/**
 * Task 2.5: Categorize a finite number.
 * @param {*} num
 * @returns {string}
 */
function checkNumberCategory(num) {
  if (typeof num !== "number" || !Number.isFinite(num)) return "invalid";
  if (num === 0) return "zero";
  if (num < 0) return "negative";
  return num % 2 === 0 ? "positive_even" : "positive_odd";
}

/**
 * Task 2.6: Return an English weekday for an integer from 1 to 7.
 * @param {number} day
 * @returns {string}
 */
function getDayName(day) {
  switch (day) {
    case 1: return "Monday";
    case 2: return "Tuesday";
    case 3: return "Wednesday";
    case 4: return "Thursday";
    case 5: return "Friday";
    case 6: return "Saturday";
    case 7: return "Sunday";
    default: return "Invalid day";
  }
}

/**
 * Task 2.7: Determine whether a year is a leap year.
 * @param {number} year
 * @returns {boolean}
 */
function isLeapYear(year) {
  if (typeof year !== "number" || !Number.isInteger(year)) return false;
  return year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);
}

/**
 * Task 2.8: Convert a score from 0 through 100 to a letter grade.
 * @param {number} score
 * @returns {string}
 */
function getGrade(score) {
  if (typeof score !== "number" || !Number.isFinite(score) || score < 0 || score > 100) {
    return "Invalid score";
  }
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}

/**
 * Task 2.9: Apply the VIP or regular-customer discount.
 * @param {boolean} isVIP
 * @param {number} totalAmount
 * @returns {number}
 */
function calculateDiscount(isVIP, totalAmount) {
  if (isVIP === true) {
    return totalAmount * (totalAmount >= 100 ? 0.8 : 0.9);
  }
  return totalAmount * (totalAmount >= 200 ? 0.9 : 1);
}

/**
 * Task 2.10: Return a traffic-light command, case-insensitively.
 * @param {*} color
 * @returns {string}
 */
function getTrafficSignal(color) {
  if (typeof color !== "string") return "UNKNOWN";
  switch (color.toLowerCase()) {
    case "red": return "STOP";
    case "yellow": return "READY";
    case "green": return "GO";
    default: return "UNKNOWN";
  }
}

/**
 * Task 2.11: Check whether someone may view a restricted movie.
 * @param {number} age
 * @param {boolean} hasParent
 * @param {boolean} isRestricted
 * @returns {boolean}
 */
function canAccessMovie(age, hasParent, isRestricted) {
  if (isRestricted === false) return true;
  return age >= 18 || (age >= 13 && hasParent === true);
}

/**
 * Task 2.12: Return the season for an integer month from 1 through 12.
 * @param {number} month
 * @returns {string}
 */
function getSeason(month) {
  if (typeof month !== "number" || !Number.isInteger(month)) return "Invalid month";
  switch (month) {
    case 12:
    case 1:
    case 2: return "Winter";
    case 3:
    case 4:
    case 5: return "Spring";
    case 6:
    case 7:
    case 8: return "Summer";
    case 9:
    case 10:
    case 11: return "Autumn";
    default: return "Invalid month";
  }
}

/**
 * Task 2.13: Perform a basic arithmetic operation.
 * @param {number} a
 * @param {number} b
 * @param {string} operation
 * @returns {number|string}
 */
function simpleCalculator(a, b, operation) {
  switch (operation) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return b === 0 ? "Error: Division by zero" : a / b;
    default: return "Error: Invalid operation";
  }
}

/**
 * Task 2.14: Format a non-negative numeric price with a currency symbol.
 * @param {*} price
 * @param {string} [currency]
 * @returns {string}
 */
function formatPrice(price, currency) {
  if (typeof price !== "number" || Number.isNaN(price) || price < 0) {
    return "Invalid price";
  }
  const symbol = currency === undefined || currency === "" ? "$" : currency;
  return `${symbol}${price}`;
}

/**
 * Task 2.15: Classify strict, loose-only, or absent equality.
 * @param {*} a
 * @param {*} b
 * @returns {string}
 */
function checkEqualityType(a, b) {
  if (a === b) return "strict";
  // Loose comparison is the behavior this exercise asks us to demonstrate.
  // eslint-disable-next-line eqeqeq
  if (a == b) return "loose";
  return "none";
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
