function toBoolean(value) {
  return Boolean(value);
}

function toNumberOrZero(value) {
  const result = Number(value);
  return Number.isNaN(result) ? 0 : result;
}

function isFalsy(value) {
  return !value;
}

function getFallback(value, defaultValue) {
  return value ?? defaultValue;
}

function checkNumberCategory(num) {
  if (typeof num !== "number" || Number.isNaN(num)) {
    return "invalid";
  }
  if (num === 0) {
    return "zero";
  }
  if (num < 0) {
    return "negative";
  }
  return num % 2 === 0 ? "positive_even" : "positive_odd";
}

function getDayName(day) {
  switch (day) {
    case 1:
      return "Monday";
    case 2:
      return "Tuesday";
    case 3:
      return "Wednesday";
    case 4:
      return "Thursday";
    case 5:
      return "Friday";
    case 6:
      return "Saturday";
    case 7:
      return "Sunday";
    default:
      return "Invalid day";
  }
}

function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function getGrade(score) {
  if (typeof score !== "number" || Number.isNaN(score) || score < 0 || score > 100) {
    return "Invalid score";
  }
  if (score >= 90) {
    return "A";
  }
  if (score >= 80) {
    return "B";
  }
  if (score >= 70) {
    return "C";
  }
  if (score >= 60) {
    return "D";
  }
  return "F";
}

function calculateDiscount(isVIP, totalAmount) {
  let percent;
  if (isVIP === true) {
    percent = totalAmount >= 100 ? 20 : 10;
  } else {
    percent = totalAmount >= 200 ? 10 : 0;
  }
  return (totalAmount * (100 - percent)) / 100;
}

function getTrafficSignal(color) {
  if (typeof color !== "string") {
    return "UNKNOWN";
  }
  switch (color.toLowerCase()) {
    case "red":
      return "STOP";
    case "yellow":
      return "READY";
    case "green":
      return "GO";
    default:
      return "UNKNOWN";
  }
}

function canAccessMovie(age, hasParent, isRestricted) {
  if (isRestricted === false) {
    return true;
  }
  return age >= 18 || (age >= 13 && hasParent === true);
}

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

function simpleCalculator(a, b, operation) {
  switch (operation) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      if (b === 0) {
        return "Error: Division by zero";
      }
      return a / b;
    default:
      return "Error: Invalid operation";
  }
}

function formatPrice(price, currency) {
  if (typeof price !== "number" || Number.isNaN(price) || price < 0) {
    return "Invalid price";
  }
  const symbol = currency === undefined || currency === null || currency === "" ? "$" : currency;
  return `${symbol}${price}`;
}

function checkEqualityType(a, b) {
  if (a === b) {
    return "strict";
  }
  if (a == b) {
    return "loose";
  }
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