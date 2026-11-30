/**
 * Task 2.1: Explicitly convert a value to a boolean.
 * @param {any} value
 * @returns {boolean}
 */
function toBoolean(value) {
  return Boolean(value);
}

/**
 * Task 2.2: Convert a value to a number, returning 0 if the result is NaN or not convertible.
 * @param {any} value
 * @returns {number}
 */
function toNumberOrZero(value) {
  if (typeof value === 'symbol') {
    return 0;
  }
  const numericValue = Number(value);
  return Number.isNaN(numericValue) ? 0 : numericValue;
}

/**
 * Task 2.3: Check whether a value is falsy in JavaScript.
 * @param {any} value
 * @returns {boolean}
 */
function isFalsy(value) {
  return !value;
}

/**
 * Task 2.4: Return value if it is neither null nor undefined, otherwise return defaultValue.
 * @param {any} value
 * @param {any} defaultValue
 * @returns {any}
 */
function getFallback(value, defaultValue) {
  return value ?? defaultValue;
}

/**
 * Task 2.5: Determine the category of a number:
 * - "positive_even" - positive and even
 * - "positive_odd"  - positive and odd
 * - "negative"      - negative
 * - "zero"          - equals 0
 * - "invalid"       - not a number or NaN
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
 * Task 2.6: Return the weekday name by number (1 -> "Monday", ..., 7 -> "Sunday"),
 * or "Invalid day" for any other input.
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
 * Task 2.7: Check whether a year is a leap year.
 * A year is a leap year if divisible by 4 and not by 100, or divisible by 400.
 * @param {number} year
 * @returns {boolean}
 */
function isLeapYear(year) {
  if (typeof year !== 'number' || Number.isNaN(year)) {
    return false;
  }
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

/**
 * Task 2.8: Return a letter grade for a score from 0 to 100:
 * - 90-100: "A"
 * - 80-89:  "B"
 * - 70-79:  "C"
 * - 60-69:  "D"
 * - 0-59:   "F"
 * - Otherwise: "Invalid score"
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
 * Task 2.9: Calculate the final price after discount:
 * - VIP customers (isVIP === true): 20% discount for purchases >= $100, otherwise 10%.
 * - Regular customers: 10% discount for purchases >= $200, otherwise 0%.
 * @param {boolean} isVIP
 * @param {number} totalAmount
 * @returns {number}
 */
function calculateDiscount(isVIP, totalAmount) {
  if (typeof totalAmount !== 'number' || Number.isNaN(totalAmount) || totalAmount < 0) {
    return 0;
  }
  if (isVIP === true) {
    const discountRate = totalAmount >= 100 ? 0.2 : 0.1;
    return totalAmount * (1 - discountRate);
  }
  const discountRate = totalAmount >= 200 ? 0.1 : 0;
  return totalAmount * (1 - discountRate);
}

const TRAFFIC_SIGNALS = {
  red: 'STOP',
  yellow: 'READY',
  green: 'GO'
};

/**
 * Task 2.10: Return the traffic light command for a color (case-insensitive):
 * - "red"    -> "STOP"
 * - "yellow" -> "READY"
 * - "green"  -> "GO"
 * - any other color or type -> "UNKNOWN"
 * @param {string} color
 * @returns {string}
 */
function getTrafficSignal(color) {
  if (typeof color !== 'string') {
    return 'UNKNOWN';
  }
  const normalizedColor = color.toLowerCase();
  return Object.hasOwn(TRAFFIC_SIGNALS, normalizedColor)
    ? TRAFFIC_SIGNALS[normalizedColor]
    : 'UNKNOWN';
}

/**
 * Task 2.11: Check movie access eligibility:
 * - Unrestricted movies (isRestricted === false) -> true
 * - Restricted movies: allowed if age >= 18 OR (age >= 13 AND hasParent === true)
 * @param {number} age
 * @param {boolean} hasParent
 * @param {boolean} isRestricted
 * @returns {boolean}
 */
function canAccessMovie(age, hasParent, isRestricted) {
  if (isRestricted === false) {
    return true;
  }
  if (typeof age !== 'number' || Number.isNaN(age)) {
    return false;
  }
  return age >= 18 || (age >= 13 && hasParent === true);
}

/**
 * Task 2.12: Return the season name for a month number (1-12):
 * - 12, 1, 2:  "Winter"
 * - 3, 4, 5:   "Spring"
 * - 6, 7, 8:   "Summer"
 * - 9, 10, 11: "Autumn"
 * - Otherwise: "Invalid month"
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
 * Task 2.13: Simple calculator for "+", "-", "*", "/":
 * - Division by zero returns "Error: Division by zero"
 * - Unsupported operation returns "Error: Invalid operation"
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
      if (b === 0) {
        return 'Error: Division by zero';
      }
      return a / b;
    default:
      return 'Error: Invalid operation';
  }
}

/**
 * Task 2.14: Format a price with a currency prefix:
 * - Invalid price (NaN, null, undefined, non-number, or < 0) returns "Invalid price"
 * - Currency defaults to "$" when omitted or empty string
 * @param {number} price
 * @param {string} [currency]
 * @returns {string}
 */
function formatPrice(price, currency) {
  if (typeof price !== 'number' || Number.isNaN(price) || price < 0) {
    return 'Invalid price';
  }
  const resolvedCurrency = typeof currency === 'string' && currency.length > 0 ? currency : '$';
  return `${resolvedCurrency}${price}`;
}

/**
 * Task 2.15: Determine how two values compare:
 * - "strict" if strictly equal (a === b)
 * - "loose"  if loosely equal (a == b) but not strictly equal
 * - "none"   otherwise
 * @param {any} a
 * @param {any} b
 * @returns {string}
 */
function checkEqualityType(a, b) {
  if (a === b) {
    return 'strict';
  }
  // Loose equality is intentionally used here to detect coercible matches per task specification.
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